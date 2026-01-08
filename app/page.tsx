import TranslationForm from "./components/TranslationForm";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-xl flex-col items-center justify-center py-20 px-4 bg-white dark:bg-black">
        <h1 className="text-3xl font-bold mb-6 text-black dark:text-zinc-50">LLM Translator</h1>
        {process.env.LLM_MODEL && <h2 className="text-md font-medium mb-8 text-zinc-600 dark:text-zinc-300">
          Powered by {process.env.LLM_MODEL}
        </h2>}
        <TranslationForm />
      </main>
    </div>
  );
}
