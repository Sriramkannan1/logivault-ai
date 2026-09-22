using System;
using System.Diagnostics;
using System.IO;

namespace LogiVaultAI.Launcher
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Title = "LogiVaultAI - Universal Setup & Launcher";
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("================================================================");
            Console.WriteLine("                LOGIVAULT AI - SETUP & LAUNCHER                ");
            Console.WriteLine("================================================================");
            Console.ResetColor();
            Console.WriteLine();

            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string frontendDir = Path.Combine(baseDir, "frontend");

            if (!Directory.Exists(frontendDir))
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("[ERROR] 'frontend' folder not found at: " + frontendDir);
                Console.WriteLine("Please ensure setup.exe is placed in the root of the LogiVaultAI directory.");
                Console.ResetColor();
                Console.WriteLine("\nPress any key to exit...");
                Console.ReadKey();
                return;
            }

            // 1. Check Node.js
            Console.Write("[1/4] Checking Node.js runtime... ");
            string nodeVer = RunCommandCapture("node", "-v");
            if (string.IsNullOrEmpty(nodeVer))
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("FAILED");
                Console.WriteLine("\n[ERROR] Node.js is not installed or not in your system PATH.");
                Console.WriteLine("Please download and install Node.js (LTS version) from: https://nodejs.org");
                Console.ResetColor();
                Console.Write("\nWould you like to open nodejs.org in your browser? (y/n): ");
                string resp = Console.ReadLine();
                if (resp != null && resp.Trim().ToLower().StartsWith("y"))
                {
                    try { Process.Start(new ProcessStartInfo("https://nodejs.org") { UseShellExecute = true }); } catch { }
                }
                Console.WriteLine("\nPress any key to exit...");
                Console.ReadKey();
                return;
            }
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine("OK (" + nodeVer.Trim() + ")");
            Console.ResetColor();

            // 2. Check npm
            Console.Write("[2/4] Checking npm package manager... ");
            string npmVer = RunCommandCapture("npm.cmd", "-v");
            if (string.IsNullOrEmpty(npmVer))
            {
                npmVer = RunCommandCapture("npm", "-v");
            }
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine("OK (" + (string.IsNullOrEmpty(npmVer) ? "found" : npmVer.Trim()) + ")");
            Console.ResetColor();

            // 3. Ensure Environment Variables (.env)
            Console.Write("[3/4] Checking configuration (.env)... ");
            string envPath = Path.Combine(frontendDir, ".env");
            string envExamplePath = Path.Combine(frontendDir, ".env.example");

            if (!File.Exists(envPath))
            {
                if (File.Exists(envExamplePath))
                {
                    File.Copy(envExamplePath, envPath);
                    Console.ForegroundColor = ConsoleColor.Yellow;
                    Console.WriteLine("RESTORED (.env restored from .env.example)");
                    Console.ResetColor();
                }
                else
                {
                    File.WriteAllText(envPath, "VITE_LOGIVAULT_API_URL=https://script.google.com/macros/s/AKfycbxSHCdofhr54s-Ny5m40X0Lle6q0V6nhtZckbevNduO2fNYt-Cm37dJtHrkbowbuveM/exec\n");
                    Console.ForegroundColor = ConsoleColor.Yellow;
                    Console.WriteLine("CREATED (default Google Apps Script URL set)");
                    Console.ResetColor();
                }
            }
            else
            {
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("OK");
                Console.ResetColor();
            }

            // 4. Check dependencies (node_modules)
            string nodeModulesPath = Path.Combine(frontendDir, "node_modules");
            Console.Write("[4/4] Checking dependencies... ");
            if (!Directory.Exists(nodeModulesPath))
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine("MISSING");
                Console.ResetColor();
                Console.WriteLine("\n--> Installing dependencies via 'npm install' (this takes ~30s)...");
                int exitCode = RunInteractive("npm.cmd", "install", frontendDir);
                if (exitCode != 0)
                {
                    // Fallback to npm if npm.cmd fails
                    exitCode = RunInteractive("npm", "install", frontendDir);
                }
                if (exitCode != 0)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("\n[ERROR] npm install failed. Please check your internet connection.");
                    Console.ResetColor();
                    Console.WriteLine("\nPress any key to exit...");
                    Console.ReadKey();
                    return;
                }
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("[OK] Dependencies installed successfully!\n");
                Console.ResetColor();
            }
            else
            {
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("OK (installed)");
                Console.ResetColor();
            }

            // 5. Interactive Menu
            Console.WriteLine();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("================================================================");
            Console.WriteLine(" Choose action:");
            Console.WriteLine("   [1] Start Development Server (http://localhost:5173) [DEFAULT]");
            Console.WriteLine("   [2] Build for Production & Preview");
            Console.WriteLine("   [3] Reinstall Clean Dependencies (npm clean install)");
            Console.WriteLine("   [4] Open Project in VS Code");
            Console.WriteLine("   [5] Exit");
            Console.WriteLine("================================================================");
            Console.ResetColor();
            Console.Write("Enter choice (1-5) [1]: ");

            string choice = Console.ReadLine();
            if (string.IsNullOrEmpty(choice)) choice = "1";
            choice = choice.Trim();

            if (choice == "1")
            {
                Console.WriteLine("\n[INFO] Starting development server...");
                OpenBrowser("http://localhost:5173");
                RunInteractive("npm.cmd", "run dev", frontendDir);
            }
            else if (choice == "2")
            {
                Console.WriteLine("\n[INFO] Compiling production build...");
                int buildExit = RunInteractive("npm.cmd", "run build", frontendDir);
                if (buildExit == 0)
                {
                    Console.ForegroundColor = ConsoleColor.Green;
                    Console.WriteLine("\n[OK] Build complete! Starting preview server...");
                    Console.ResetColor();
                    OpenBrowser("http://localhost:4173");
                    RunInteractive("npm.cmd", "run preview", frontendDir);
                }
            }
            else if (choice == "3")
            {
                Console.WriteLine("\n[INFO] Removing existing node_modules...");
                if (Directory.Exists(nodeModulesPath))
                {
                    try { Directory.Delete(nodeModulesPath, true); } catch { }
                }
                Console.WriteLine("[INFO] Running npm install...");
                RunInteractive("npm.cmd", "install", frontendDir);
                Console.WriteLine("\nDone. Press any key to exit.");
                Console.ReadKey();
            }
            else if (choice == "4")
            {
                RunInteractive("code.cmd", ".", baseDir);
            }
        }

        static void OpenBrowser(string url)
        {
            try
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            catch { }
        }

        static string RunCommandCapture(string command, string arguments)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(command, arguments)
                {
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                using (Process p = Process.Start(psi))
                {
                    string output = p.StandardOutput.ReadToEnd();
                    p.WaitForExit(3000);
                    return output;
                }
            }
            catch
            {
                return null;
            }
        }

        static int RunInteractive(string command, string arguments, string workingDir)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(command, arguments)
                {
                    WorkingDirectory = workingDir,
                    UseShellExecute = false
                };
                using (Process p = Process.Start(psi))
                {
                    p.WaitForExit();
                    return p.ExitCode;
                }
            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("[ERROR] " + ex.Message);
                Console.ResetColor();
                return -1;
            }
        }
    }
}
