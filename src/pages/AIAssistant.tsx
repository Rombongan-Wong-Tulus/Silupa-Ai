import { FormEvent, useState } from 'react';
import { Bot, Database, Loader2, Send, Sparkles, User } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { askSilupaAssistant } from '../lib/geminiAssistant';
import { formatKg, formatPercent, getSilupaSummary } from '../lib/silupaAnalytics';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  source?: 'gemini' | 'local';
}

const suggestedQuestions = [
  'Berapa rata-rata stok semua lumbung?',
  'Lumbung mana yang paling penuh?',
  'Komoditas apa yang total panennya terbesar?',
  'Berapa total panen padi?',
  'Bagaimana status distribusi saat ini?',
];

const isGeminiConfigured = Boolean(import.meta.env.VITE_GEMINI_API_KEY);

export function AIAssistant() {
  const summary = getSilupaSummary();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        'Halo, saya Asisten AI SiLupa. Saya bisa membantu membaca data panen, stok lumbung, distribusi, kualitas, dan laporan bulanan.',
      source: isGeminiConfigured ? 'gemini' : 'local',
    },
  ]);

  const askQuestion = async (question: string) => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: trimmedQuestion,
    };

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await askSilupaAssistant(trimmedQuestion);
      const assistantMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.answer,
        source: response.source,
      };

      setMessages((current) => [...current, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(input);
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-3xl font-heading font-semibold text-foreground">Asisten AI SiLupa</h1>
              <p className="text-muted-foreground mt-1">Tanya data lumbung, panen, distribusi, dan laporan dalam Bahasa Indonesia.</p>
            </div>
          </div>
        </div>
        <Badge variant="outline" className="w-fit border-primary/20 bg-primary/10 text-primary">
          {isGeminiConfigured ? 'Gemini aktif' : 'Mode lokal'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <Card className="border-border min-h-[640px] flex flex-col">
          <CardHeader className="border-b border-border">
            <CardTitle className="text-foreground flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" strokeWidth={1.5} />
              Percakapan Data
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col p-0">
            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
              {messages.map((message) => {
                const isAssistant = message.role === 'assistant';
                const Icon = isAssistant ? Bot : User;

                return (
                  <div key={message.id} className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
                    {isAssistant && (
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed ${
                        isAssistant
                          ? 'bg-muted text-foreground'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      <p className={isAssistant ? 'text-foreground whitespace-pre-line' : 'text-primary-foreground whitespace-pre-line'}>
                        {message.content}
                      </p>
                      {message.source && (
                        <span className="mt-2 inline-flex text-xs text-muted-foreground">
                          Sumber: {message.source === 'gemini' ? 'Gemini API' : 'Perhitungan lokal'}
                        </span>
                      )}
                    </div>
                    {!isAssistant && (
                      <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.5} />
                  <span className="text-sm">Menganalisis data SiLupa...</span>
                </div>
              )}
            </div>

            <div className="border-t border-border p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question) => (
                  <Button
                    key={question}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void askQuestion(question)}
                    className="bg-background text-foreground border-border hover:bg-muted"
                  >
                    {question}
                  </Button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <Input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Tulis pertanyaan tentang data SiLupa..."
                  className="bg-background text-foreground border-border"
                />
                <Button type="submit" disabled={isLoading} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} /> : <Send className="w-4 h-4" strokeWidth={1.5} />}
                  Kirim
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" strokeWidth={1.5} />
                Data Cepat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Panen</p>
                <p className="text-2xl font-heading font-semibold text-foreground">{formatKg(summary.totalHarvestKg)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rata-rata Stok/Lumbung</p>
                <p className="text-2xl font-heading font-semibold text-foreground">{formatKg(summary.averageLumbungStockKg)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Keterisian Total</p>
                <p className="text-2xl font-heading font-semibold text-foreground">{formatPercent(summary.totalUtilizationPercent)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Komoditas Terbesar</p>
                <p className="text-2xl font-heading font-semibold text-foreground">{summary.topCategory}</p>
                <p className="text-sm text-muted-foreground">{formatKg(summary.topCategoryKg)}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Prioritas Lumbung</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {summary.lumbungsWithUtilization
                .slice()
                .sort((a, b) => b.utilizationPercent - a.utilizationPercent)
                .slice(0, 3)
                .map((lumbung) => (
                  <div key={lumbung.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-foreground">{lumbung.name}</p>
                      <span className="text-sm text-muted-foreground">{formatPercent(lumbung.utilizationPercent)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.min(lumbung.utilizationPercent, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
