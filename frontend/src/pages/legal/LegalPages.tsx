import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  FileText,
  Lock,
  CheckCircle2,
  Mail,
  ArrowRight,
  Scale,
  ShieldAlert,
  CircleAlert,
  Cookie,
  Settings,
} from 'lucide-react';

function LegalTabs({ active }: { active: 'privacy' | 'terms' | 'cookies' }) {
  const tabClass = (key: 'privacy' | 'terms' | 'cookies') =>
    active === key
      ? 'px-4 py-1.5 rounded-full text-xs font-semibold bg-company-purple text-white shadow-sm'
      : 'px-4 py-1.5 rounded-full text-xs font-medium text-gray-600 hover:text-company-purple hover:bg-company-purple/5 transition-colors border border-gray-200';

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <Link to="/privacy" className={tabClass('privacy')}>
        Privacy Policy
      </Link>
      <Link to="/terms" className={tabClass('terms')}>
        Terms of Service
      </Link>
      <Link to="/cookies" className={tabClass('cookies')}>
        Cookie Policy
      </Link>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <div className="animate-in fade-in duration-500 pb-24 max-w-4xl mx-auto">
      <div className="text-center pt-8 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Shield size={13} /> Legal &amp; Compliance
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display text-company-dark tracking-tight mb-4"
        >
          Privacy Policy
        </motion.h1>
        <p className="text-sm text-company-muted font-light">
          Effective Date: September 1, 2026 • Last updated: September 16, 2026
        </p>
        <LegalTabs active="privacy" />
      </div>

      <div className="bg-white border border-gray-200/90 rounded-3xl p-8 sm:p-12 shadow-sm space-y-10 text-gray-700 font-light text-sm sm:text-base leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">1. Commitment to Privacy</h2>
          <p>
            LogivaultAI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your personal
            information and respecting your data privacy rights. This Privacy Policy outlines our practices regarding
            the collection, use, processing, and protection of information when you access our platforms, websites,
            APIs, and associated intelligent services.
          </p>
          <p>
            As a builder of specialized AI platforms and autonomous agent architectures, we apply strict zero-retention
            principles to client proprietary datasets and implement rigorous cryptographic isolation.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">2. Information We Collect</h2>
          <p>We collect information in the following categories:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80">
              <div className="flex items-center gap-2 font-semibold text-company-dark mb-2 text-sm">
                <FileText size={16} className="text-company-purple" /> Account &amp; Contact Data
              </div>
              <p className="text-xs text-gray-600 font-light">
                Name, corporate email address, organization name, role, phone number, and communication preferences
                provided during inquiry or platform deployment.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80">
              <div className="flex items-center gap-2 font-semibold text-company-dark mb-2 text-sm">
                <Lock size={16} className="text-company-purple" /> Operational Telemetry
              </div>
              <p className="text-xs text-gray-600 font-light">
                System performance diagnostics, API latency statistics, and error traces. We do not inspect unencrypted
                runtime payload content.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold flex items-center gap-2">
            <Shield size={20} className="text-company-purple" /> 3. AI Safety &amp; Data Processing Principles
          </h2>
          <div className="p-6 rounded-2xl bg-company-purple/5 border border-company-purple/20 space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-company-purple shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-company-dark font-medium">
                <strong>No Client Data In Model Retraining:</strong> We do NOT use proprietary client data, resumes,
                corporate documents, or private knowledge bases to train public foundation models.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-company-purple shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-company-dark font-medium">
                <strong>Ephemeral Execution:</strong> Dynamic context injection, vector retrieval, and agent execution
                runs happen in isolated sandbox environments with automated cleanup.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-company-purple shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-company-dark font-medium">
                <strong>Deterministic Guardrails:</strong> Output filtering and prompt-injection defenses operate to
                prevent unintended data exposure.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            4. How We Use Collected Information
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>To provision, maintain, and secure LogivaultAI software ecosystems and client sandbox environments.</li>
            <li>To respond to enterprise inquiries, partnership proposals, and support requests.</li>
            <li>To detect, prevent, and mitigate technical vulnerabilities, security breaches, and fraudulent access.</li>
            <li>To comply with regulatory audit requirements and applicable data governance frameworks.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            5. Data Protection &amp; Retention
          </h2>
          <p>
            We implement industry-standard encryption protocols (TLS 1.3 in transit and AES-256 at rest) across all
            communication channels and storage endpoints. Personal contact data is retained only for as long as
            necessary to fulfill business engagements or comply with statutory requirements.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">6. Your Privacy Rights</h2>
          <p>
            Depending on your jurisdiction (including GDPR, CCPA, and applicable regional privacy laws), you have the
            right to request access to, correction of, or deletion of your personal information held by LogivaultAI. To
            exercise any of these rights, contact us using the details below.
          </p>
        </section>

        <section className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-company-dark mb-1">Data Privacy Officer</h3>
            <p className="text-xs text-gray-500">For privacy requests, audit inquiries, or data deletion queries:</p>
            <a
              href="mailto:info.logivaultai@gmail.com"
              className="text-xs font-semibold text-company-purple hover:underline inline-flex items-center gap-1.5 mt-2"
            >
              <Mail size={13} /> info.logivaultai@gmail.com
            </a>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-company-purple text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-company-indigo transition-all shadow-sm"
          >
            Contact Legal Team <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="animate-in fade-in duration-500 pb-24 max-w-4xl mx-auto">
      <div className="text-center pt-8 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Scale size={13} /> Legal &amp; Terms
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display text-company-dark tracking-tight mb-4"
        >
          Terms of Service
        </motion.h1>
        <p className="text-sm text-company-muted font-light">
          Effective Date: September 1, 2026 • Last updated: September 16, 2026
        </p>
        <LegalTabs active="terms" />
      </div>

      <div className="bg-white border border-gray-200/90 rounded-3xl p-8 sm:p-12 shadow-sm space-y-10 text-gray-700 font-light text-sm sm:text-base leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">1. Agreement to Terms</h2>
          <p>
            By accessing or utilizing any software, APIs, web interfaces, or products engineered by LogivaultAI
            (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you agree to be bound by these
            Terms of Service. If you are entering into this agreement on behalf of a company or other legal entity, you
            represent that you have the authority to bind such entity.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            2. Platform Access &amp; License Grant
          </h2>
          <p>
            Subject to compliance with these terms, LogivaultAI grants you a limited, non-exclusive, non-transferable,
            and revocable license to access our publicly accessible platforms, demonstrator applications, and deployed
            client instances in accordance with your authorized tier.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold flex items-center gap-2">
            <ShieldAlert size={20} className="text-company-purple" /> 3. Acceptable Use &amp; AI Safety
          </h2>
          <p>You agree not to engage in any of the following prohibited activities:</p>
          <div className="space-y-2.5 pt-1">
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 text-xs sm:text-sm">
              <CircleAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span>
                Reverse engineering, decompiling, or attempting to reconstruct underlying model weights, prompts, or
                proprietary routing algorithms.
              </span>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 text-xs sm:text-sm">
              <CircleAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span>
                Employing automated scraping, adversarial injection attacks, or denial-of-service attempts against
                LogivaultAI endpoint infrastructure.
              </span>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 text-xs sm:text-sm">
              <CircleAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span>
                Using generated outputs to violate applicable regional laws, intellectual property rights, or individual
                privacy.
              </span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            4. Intellectual Property Rights
          </h2>
          <p>
            All brand trademarks, trade dress, codebases, software architectures, user interfaces, documentation, and
            visual identities associated with LogivaultAI are and remain the exclusive intellectual property of
            LogivaultAI.
          </p>
          <p>
            Users retain full ownership and intellectual rights over raw input data supplied into deployed platform
            instances.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            5. Disclaimers &amp; Limitation of Liability
          </h2>
          <p>
            Our software applications and AI capabilities are provided on an &quot;as is&quot; and &quot;as
            available&quot; basis without warranties of any kind, whether express or implied. LogivaultAI does not
            warrant that AI-generated synthetic outputs are free from probabilistic variance.
          </p>
          <p className="text-xs text-gray-500">
            To the maximum extent permitted by applicable law, in no event shall LogivaultAI or its founders, officers,
            or partners be liable for indirect, incidental, special, consequential, or punitive damages.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            6. Governing Law &amp; Dispute Resolution
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction of
            incorporation of LogivaultAI, without regard to its conflict of law provisions.
          </p>
        </section>

        <section className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-company-dark mb-1">Legal Inquiries</h3>
            <p className="text-xs text-gray-500">For questions regarding terms, licensing, or enterprise agreements:</p>
            <a
              href="mailto:info.logivaultai@gmail.com"
              className="text-xs font-semibold text-company-purple hover:underline inline-flex items-center gap-1.5 mt-2"
            >
              <Mail size={13} /> info.logivaultai@gmail.com
            </a>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-company-purple text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-company-indigo transition-all shadow-sm"
          >
            Contact Legal Team <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </div>
  );
}

export function CookiePolicy() {
  return (
    <div className="animate-in fade-in duration-500 pb-24 max-w-4xl mx-auto">
      <div className="text-center pt-8 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Cookie size={13} /> Cookie &amp; Storage Notice
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-display text-company-dark tracking-tight mb-4"
        >
          Cookie Policy
        </motion.h1>
        <p className="text-sm text-company-muted font-light">
          Effective Date: September 1, 2026 • Last updated: September 16, 2026
        </p>
        <LegalTabs active="cookies" />
      </div>

      <div className="bg-white border border-gray-200/90 rounded-3xl p-8 sm:p-12 shadow-sm space-y-10 text-gray-700 font-light text-sm sm:text-base leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            1. What Are Cookies &amp; Local Storage?
          </h2>
          <p>
            Cookies are small text files placed on your browser or device when you visit web pages. We also utilize
            modern browser storage mechanisms such as{' '}
            <code className="bg-gray-100 text-company-purple px-1.5 py-0.5 rounded text-xs">localStorage</code> and{' '}
            <code className="bg-gray-100 text-company-purple px-1.5 py-0.5 rounded text-xs">sessionStorage</code> to
            deliver fast, persistent, and secure web application experiences.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            2. Categories of Storage We Use
          </h2>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80">
              <div className="flex items-center gap-2 font-bold text-company-dark mb-2 text-sm sm:text-base">
                <Shield size={18} className="text-company-purple" /> 1. Strictly Necessary &amp; Authentication
              </div>
              <p className="text-xs sm:text-sm text-gray-600 font-light mb-3">
                Essential for core website operation, security validation, and preserving authenticated session states in
                admin consoles. These cannot be disabled without impairing functionality.
              </p>
              <span className="text-[11px] font-semibold text-company-purple bg-company-purple/10 px-2.5 py-1 rounded-md">
                Always Active
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80">
              <div className="flex items-center gap-2 font-bold text-company-dark mb-2 text-sm sm:text-base">
                <Settings size={18} className="text-company-purple" /> 2. Functional &amp; Preference Storage
              </div>
              <p className="text-xs sm:text-sm text-gray-600 font-light mb-3">
                Used to remember your UI preferences, tab selections, catalog view modes, and client session filters so
                you don&apos;t have to reconfigure them on every visit.
              </p>
              <span className="text-[11px] font-semibold text-gray-600 bg-gray-200 px-2.5 py-1 rounded-md">
                Functional
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80">
              <div className="flex items-center gap-2 font-bold text-company-dark mb-2 text-sm sm:text-base">
                <CheckCircle2 size={18} className="text-company-purple" /> 3. Performance &amp; Diagnostics
              </div>
              <p className="text-xs sm:text-sm text-gray-600 font-light">
                Anonymized aggregate performance measurements to identify slow network requests, route transition latency,
                and system stability across browser versions.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">3. Third-Party Integrations</h2>
          <p>
            Our web applications may integrate with trusted third-party cloud services (such as Google Drive CDN for
            media rendering or external video players for product demonstrations). These providers may set cookies
            governed by their respective privacy policies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display text-company-dark font-bold">
            4. Managing Your Cookie Preferences
          </h2>
          <p>
            You can configure your browser to decline cookies or alert you when a cookie is placed. Note that disabling
            essential storage keys may prevent authenticated portals from functioning properly.
          </p>
        </section>

        <section className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-company-dark mb-1">Have Questions?</h3>
            <p className="text-xs text-gray-500">Contact our compliance team regarding data storage questions:</p>
            <a
              href="mailto:info.logivaultai@gmail.com"
              className="text-xs font-semibold text-company-purple hover:underline inline-flex items-center gap-1.5 mt-2"
            >
              <Mail size={13} /> info.logivaultai@gmail.com
            </a>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-company-purple text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-company-indigo transition-all shadow-sm"
          >
            Contact Support <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </div>
  );
}
