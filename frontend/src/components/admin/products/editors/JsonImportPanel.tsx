import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileJson,
  Upload,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Download,
  Image as ImageIcon,
  ExternalLink,
  Loader2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { mediaService } from '../../../../services/mediaService';
import { getDirectImageUrl } from '../../../../services/productService';
import type { MediaAsset } from '../../../../types/media';

interface JsonImportPanelProps {
  formData: any;
  onApplyJson: (parsed: any) => Promise<void> | void;
  onMediaLinked: (updates: Record<string, any>) => void;
  onSwitchTab: (tabId: string) => void;
}

const SAMPLE_PRODUCT_JSON = {
  name: 'LogiFlow AI',
  slug: 'logiflow-ai',
  tagline: 'Autonomous supply chain intelligence',
  shortDescription: 'Real-time predictive routing and autonomous inventory orchestration.',
  longDescription:
    'LogiFlow AI unifies warehouse telemetry, supplier SLAs, and demand forecasting into an autonomous decisioning engine.',
  category: 'Enterprise AI',
  status: 'PUBLISHED',
  visibility: 'PUBLIC',
  featured: true,
  displayOrder: 1,
  websiteUrl: 'https://logivault.ai/products/logiflow-ai',
  documentationUrl: 'https://docs.logivault.ai/logiflow',
  problemStatement:
    'Manual logistics coordination across fragmented ERPs causes costly delays and stockouts.',
  howItWorks:
    '1. Connects to ERP & WMS streams.\n2. Builds a live operational context graph.\n3. Executes automated routing & replenishment.',
  features: [
    {
      title: 'Predictive Demand Engine',
      description: 'Forecasts regional inventory needs 30 days ahead with 96% accuracy.',
    },
  ],
  capabilities: [
    {
      title: 'Multi-Agent Dispatch',
      description: 'Autonomous agents negotiate carrier slots and optimize freight loads.',
    },
  ],
  useCases: [
    {
      title: 'Cold-Chain Monitoring',
      description: 'Prevents spoilage with instant rerouting on temperature anomalies.',
      audience: 'Supply Chain Directors',
      outcome: '42% reduction in transit waste',
    },
  ],
  integrations: [{ name: 'SAP S/4HANA', category: 'ERP', description: 'Bi-directional sync' }],
};

function ensureItemIds(arr: any, fallbackKey = 'title') {
  if (!Array.isArray(arr)) return [];
  return arr.map((item, idx) => {
    if (typeof item === 'string') return item;
    return {
      ...item,
      id: item?.id || crypto.randomUUID(),
      displayOrder: typeof item?.displayOrder === 'number' ? item.displayOrder : idx,
      [fallbackKey]: item?.[fallbackKey] ?? '',
    };
  });
}

export default function JsonImportPanel({
  formData,
  onApplyJson,
  onMediaLinked,
  onSwitchTab,
}: JsonImportPanelProps) {
  const [isDraggingJson, setIsDraggingJson] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{
    status: 'success' | 'error';
    message: string;
    populatedTabs?: { id: string; label: string; count?: number }[];
    fileName?: string;
  } | null>(null);

  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);

  const processJsonFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
      setImportResult({
        status: 'error',
        message: 'Please upload a valid .json file.',
      });
      return;
    }

    setImporting(true);
    setImportResult(null);

    try {
      const text = await file.text();
      const raw = JSON.parse(text);
      const source = Array.isArray(raw) ? raw[0] : raw;

      if (!source || typeof source !== 'object') {
        throw new Error('JSON must be an object describing the product.');
      }

      const resolvedWebsiteUrl = String(
        source.websiteUrl ??
          source.website_url ??
          source.website ??
          source.projectUrl ??
          source.appUrl ??
          source.liveUrl ??
          source.links?.website ??
          source.links?.url ??
          formData.websiteUrl ??
          ''
      ).trim();

      const resolvedDocumentationUrl = String(
        source.documentationUrl ??
          source.documentation_url ??
          source.docsUrl ??
          source.docs_url ??
          source.documentation ??
          source.docs ??
          source.links?.documentation ??
          source.links?.docs ??
          formData.documentationUrl ??
          ''
      ).trim();

      const normalized: Record<string, any> = {
        ...formData,
        ...source,
        websiteUrl: resolvedWebsiteUrl,
        documentationUrl: resolvedDocumentationUrl,
        slug:
          source.slug ||
          (source.name
            ? source.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')
            : formData.slug),
        features: source.features ? ensureItemIds(source.features, 'title') : formData.features || [],
        capabilities: source.capabilities
          ? ensureItemIds(source.capabilities, 'title')
          : formData.capabilities || [],
        useCases: source.useCases ? ensureItemIds(source.useCases, 'title') : formData.useCases || [],
        integrations: source.integrations
          ? ensureItemIds(source.integrations, 'name')
          : formData.integrations || [],
      };

      const tabs: { id: string; label: string; count?: number }[] = [];
      if (normalized.name || normalized.tagline || normalized.shortDescription) {
        tabs.push({ id: 'overview', label: 'Overview' });
      }
      if (normalized.logoUrl || normalized.heroImageUrl || normalized.thumbnailUrl || normalized.logo || normalized.hero) {
        tabs.push({ id: 'media', label: 'Media' });
      }
      if (normalized.problemStatement || normalized.howItWorks) {
        tabs.push({ id: 'story', label: 'Story' });
      }
      if (normalized.features?.length) tabs.push({ id: 'features', label: 'Features', count: normalized.features.length });
      if (normalized.capabilities?.length) {
        tabs.push({ id: 'capabilities', label: 'Capabilities', count: normalized.capabilities.length });
      }
      if (normalized.useCases?.length) tabs.push({ id: 'usecases', label: 'Use Cases', count: normalized.useCases.length });
      if (normalized.integrations?.length) {
        tabs.push({ id: 'integrations', label: 'Integrations', count: normalized.integrations.length });
      }

      await onApplyJson(normalized);

      setImportResult({
        status: 'success',
        message: 'JSON parsed, mapped to all matching tabs, and synced to the spreadsheet.',
        populatedTabs: tabs,
        fileName: file.name,
      });
    } catch (err: any) {
      setImportResult({
        status: 'error',
        message: err?.message || 'Failed to parse JSON file.',
      });
    } finally {
      setImporting(false);
    }
  };

  const handleDownloadSample = () => {
    const blob = new Blob([JSON.stringify(SAMPLE_PRODUCT_JSON, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'logivault-product-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = async (file: File) => {
    setUploadError(null);
    setUploadingSlot('logo');

    try {
      const token = localStorage.getItem('adminToken') || '';
      const asset = await mediaService.uploadAsset(token, file, {
        assetType: 'logo' as MediaAsset['assetType'],
        productId: formData.id || formData.slug || undefined,
      });

      const mediaRef = { mediaId: asset.id, url: asset.url, type: 'logo' };
      onMediaLinked({ logo: mediaRef, logoUrl: asset.url });
    } catch (err: any) {
      setUploadError(err?.message || 'Failed to upload logo to Google Drive.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const imageSlots: {
    key: 'logo';
    label: string;
    cellName: string;
    currentUrl: string;
  }[] = [
    {
      key: 'logo',
      label: 'Product Logo',
      cellName: 'logoUrl',
      currentUrl: formData.logoUrl || formData.logo?.url || '',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-company-purple mb-1">
            <Sparkles size={13} /> Automated Product Ingestion
          </div>
          <h2 className="text-xl font-semibold text-company-dark">JSON &amp; Drive Media Insertion</h2>
          <p className="text-xs text-gray-500 mt-1">
            Upload a <code className="text-company-purple">.json</code> file to auto-fill every tab and sync to Google Sheets, or drop images to upload directly to Google Drive.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadSample}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold hover:bg-company-purple/10 transition-all shrink-0"
        >
          <Download size={14} /> Sample JSON
        </button>
      </div>

      {/* JSON Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingJson(true);
        }}
        onDragLeave={() => setIsDraggingJson(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDraggingJson(false);
          const file = e.dataTransfer.files?.[0];
          if (file) processJsonFile(file);
        }}
        onClick={() => jsonInputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all overflow-hidden ${
          isDraggingJson
            ? 'border-company-purple bg-company-purple/5 scale-[1.01]'
            : 'border-gray-200 hover:border-company-purple/50 bg-gradient-to-br from-white via-white to-company-purple/[0.03]'
        }`}
      >
        <input
          ref={jsonInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processJsonFile(file);
            e.target.value = '';
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-company-purple/10 border border-company-purple/20 flex items-center justify-center text-company-purple mb-4 shadow-sm">
            {importing ? <Loader2 size={26} className="animate-spin" /> : <FileJson size={26} />}
          </div>
          <h3 className="text-base font-semibold text-company-dark mb-1">
            {importing ? 'Parsing JSON & Syncing to Spreadsheet...' : 'Drop product .json file here or click to browse'}
          </h3>
          <p className="text-xs text-gray-500 max-w-md">
            All matching fields (Overview, Story, Features, Capabilities, Use Cases, Integrations) will be mapped automatically.
          </p>
        </div>
      </div>

      {/* Sarvam-inspired Animated Insertion Result */}
      <AnimatePresence mode="wait">
        {importResult && (
          <motion.div
            key={importResult.status + (importResult.fileName || '')}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className={`rounded-2xl border p-6 relative overflow-hidden ${
              importResult.status === 'success'
                ? 'border-company-purple/25 bg-gradient-to-br from-company-purple/[0.04] via-white to-company-indigo/[0.04] shadow-lg shadow-company-purple/5'
                : 'border-red-200 bg-red-50/70'
            }`}
          >
            {importResult.status === 'success' ? (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="w-10 h-10 rounded-xl bg-company-purple text-white flex items-center justify-center shadow-md shadow-company-purple/25"
                    >
                      <CheckCircle2 size={20} />
                    </motion.div>
                    <div>
                      <div className="text-sm font-bold text-company-dark">
                        {formData.name || 'Product'} Imported &amp; Synced
                      </div>
                      <div className="text-xs text-gray-500">{importResult.message}</div>
                    </div>
                  </div>
                  {importResult.fileName && (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white border border-company-purple/15 text-company-purple">
                      {importResult.fileName}
                    </span>
                  )}
                </div>

                {/* Live Animated Product Preview Pill Grid */}
                {importResult.populatedTabs && importResult.populatedTabs.length > 0 && (
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2.5 flex items-center gap-1.5">
                      <Layers size={12} className="text-company-purple" /> Populated Tabs (Click to inspect)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {importResult.populatedTabs.map((tab, idx) => (
                        <motion.button
                          key={tab.id}
                          type="button"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04, duration: 0.25 }}
                          whileHover={{ y: -2 }}
                          onClick={() => onSwitchTab(tab.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-company-purple/20 hover:border-company-purple text-xs font-medium text-company-dark hover:text-company-purple shadow-sm transition-all"
                        >
                          <span>{tab.label}</span>
                          {typeof tab.count === 'number' && (
                            <span className="px-1.5 py-0.5 rounded-full bg-company-purple/10 text-company-purple text-[10px] font-bold">
                              {tab.count}
                            </span>
                          )}
                          <ArrowRight size={11} className="opacity-50" />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3 text-red-700 text-sm">
                <AlertCircle size={18} className="shrink-0" />
                <span>{importResult.message}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auto-Upload Images to Google Drive & Link Cell */}
      <div className="pt-4 border-t border-gray-100 space-y-5">
        <div>
          <h3 className="text-base font-semibold text-company-dark flex items-center gap-2">
            <ImageIcon size={18} className="text-company-purple" />
            Direct Image Upload → Google Drive &amp; Sheet Link Cell
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Insert any image below. It uploads automatically to Google Drive and places the link into the corresponding product cell.
          </p>
        </div>

        {uploadError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}

        <div className="max-w-sm">
          {imageSlots.map((slot) => {
            const isUploading = uploadingSlot === slot.key;
            const previewUrl = slot.currentUrl ? getDirectImageUrl(slot.currentUrl) : '';

            return (
              <motion.label
                key={slot.key}
                whileHover={{ y: -2 }}
                className="group relative flex flex-col justify-between p-4 rounded-2xl border border-gray-200 hover:border-company-purple/40 bg-white cursor-pointer transition-all shadow-sm hover:shadow-md"
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={Boolean(uploadingSlot)}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file);
                    e.target.value = '';
                  }}
                />

                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-company-dark">{slot.label}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-company-purple/5 text-company-purple border border-company-purple/15">
                    {slot.cellName}
                  </span>
                </div>

                <div className="h-24 rounded-xl bg-gray-50 border border-dashed border-gray-200 group-hover:border-company-purple/30 flex items-center justify-center overflow-hidden mb-3 relative">
                  {isUploading ? (
                    <div className="flex flex-col items-center gap-1.5 text-company-purple">
                      <Loader2 size={20} className="animate-spin" />
                      <span className="text-[11px] font-medium">Uploading to Drive...</span>
                    </div>
                  ) : previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={slot.label}
                      className="max-h-full max-w-full object-contain p-1.5"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-gray-400 group-hover:text-company-purple transition-colors">
                      <Upload size={18} />
                      <span className="text-[11px]">Select image</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="truncate text-gray-400 max-w-[160px]">
                    {slot.currentUrl ? slot.currentUrl : 'No link set'}
                  </span>
                  {slot.currentUrl && (
                    <a
                      href={slot.currentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-company-purple hover:underline inline-flex items-center gap-0.5 shrink-0 font-medium"
                    >
                      Link <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </motion.label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
