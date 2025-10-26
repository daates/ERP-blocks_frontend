import Header from "@/components/Header";
import Section from "@/components/Section";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Header />
      <main className="mx-auto max-w-8xl px-10 py-6 sm:py-8">
        {/* Hero */}
        <Section height="lg">
          <div>
            <div className="text-sm font-semibold">Мы очень крутые</div>
            <div className="text-sm font-semibold">потому-то</div>
            <div className="text-sm font-semibold">потому-то</div>
          </div>
        </Section>

        {/* Description */}
        <div className="h-6" />
        <Section height="md">
          <div>
            <div className="font-semibold">Более подробное описание</div>
            <div className="font-semibold">почему мы крутые и нам стоит</div>
            <div className="font-semibold">платить деньги</div>
          </div>
        </Section>

        {/* Contacts / Pricing */}
        <div className="h-6" />
        <Section height="md">
          <div>
            <div className="font-semibold">Контактная информация</div>
            <div className="font-semibold">Возможно информация о</div>
            <div className="font-semibold">тарифах</div>
          </div>
        </Section>
      </main>
    </div>
  );
}
