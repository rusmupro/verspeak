import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function Admin() {
  const queryClient = useQueryClient();
  const [pricingByLanguage, setPricingByLanguage] = useState({});
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [telegramToken, setTelegramToken] = useState("");
  const [telegramChatId, setTelegramChatId] = useState("");
  const [telegramSaveStatus, setTelegramSaveStatus] = useState(null);

  const languages = [
    { code: "en", name: "English" },
    { code: "ru", name: "Русский" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "zh", name: "中文" },
    { code: "ar", name: "العربية" }
  ];

  // Pricing Queries
  const { data: pricingData, isLoading: pricingLoading } = useQuery({
    queryKey: ['quizPricing'],
    queryFn: async () => {
      const list = await base44.entities.QuizPricing.list();
      return list || [];
    }
  });

  // User Query for Telegram Settings
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const currentUser = await base44.auth.me();
      return currentUser;
    }
  });

  // Pricing Mutations
  const createPricingMutation = useMutation({
    mutationFn: (data) => base44.entities.QuizPricing.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['quizPricing']);
      toast.success('Настройки сохранены');
    }
  });

  const updatePricingMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.QuizPricing.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['quizPricing']);
      toast.success('Настройки обновлены');
    }
  });

  // Telegram Mutation
  const saveTelegramMutation = useMutation({
    mutationFn: async (data) => {
      await base44.auth.updateMe({
        telegramToken: data.telegramToken,
        telegramChatId: data.telegramChatId
      });
      return data;
    },
    onSuccess: () => {
      setTelegramSaveStatus('success');
      setTimeout(() => setTelegramSaveStatus(null), 3000);
    },
    onError: (error) => {
      setTelegramSaveStatus('error');
      console.error('Error saving settings:', error);
    }
  });

  // Initialize pricing
  useEffect(() => {
    if (pricingData && Array.isArray(pricingData)) {
      const grouped = {};
      pricingData.forEach(price => {
        grouped[price.language] = price;
      });
      setPricingByLanguage(grouped);
    }
  }, [pricingData]);

  // Initialize telegram settings
  useEffect(() => {
    if (user?.telegramToken) {
      setTelegramToken(user.telegramToken);
    }
    if (user?.telegramChatId) {
      setTelegramChatId(user.telegramChatId);
    }
  }, [user]);

  // Pricing handlers
  const handlePricingSave = () => {
    const current = pricingByLanguage[selectedLanguage];
    if (current?.id) {
      updatePricingMutation.mutate({ id: current.id, data: current });
    } else {
      createPricingMutation.mutate({ ...current, name: `Pricing - ${selectedLanguage}`, language: selectedLanguage });
    }
  };

  const updateField = (field, value) => {
    setPricingByLanguage(prev => ({
      ...prev,
      [selectedLanguage]: {
        ...prev[selectedLanguage],
        [field]: parseFloat(value) || 0
      }
    }));
  };

  const currentPricing = pricingByLanguage[selectedLanguage] || {
    offline_base_price: 500,
    online_base_price: 300,
    hybrid_base_price: 400,
    interpreter_cost_per_hour_per_language: 200,
    large_event_multiplier: 1.5,
    large_event_threshold: 100
  };

  // Telegram handlers
  const handleTelegramSave = () => {
    saveTelegramMutation.mutate({
      telegramToken,
      telegramChatId
    });
  };

  // Admin check
  if (user && user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-red-500">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
            <p className="text-gray-600">Only administrators can access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  if (pricingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-violet-600" />
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-gray-50 py-12 pt-32">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Администрация</h1>
          <p className="text-gray-600">Управление настройками платформы</p>
        </div>

        <Tabs defaultValue="pricing" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pricing">Цены Квиза</TabsTrigger>
            <TabsTrigger value="telegram">Telegram Settings</TabsTrigger>
          </TabsList>

          {/* Quiz Pricing Tab */}
          <TabsContent value="pricing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Базовые цены мероприятий</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Язык</label>
                  <div className="flex flex-wrap gap-2">
                    {languages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                          selectedLanguage === lang.code
                            ? "bg-violet-600 text-white"
                            : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Офлайн мероприятие
                    </label>
                    <Input
                      type="number"
                      value={currentPricing?.offline_base_price || 0}
                      onChange={(e) => updateField("offline_base_price", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Онлайн мероприятие
                    </label>
                    <Input
                      type="number"
                      value={currentPricing?.online_base_price || 0}
                      onChange={(e) => updateField("online_base_price", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Гибридное мероприятие
                    </label>
                    <Input
                      type="number"
                      value={currentPricing?.hybrid_base_price || 0}
                      onChange={(e) => updateField("hybrid_base_price", e.target.value)}
                    />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Переводчики</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Стоимость переводчика за час на один язык
                    </label>
                    <Input
                      type="number"
                      value={currentPricing?.interpreter_cost_per_hour_per_language || 0}
                      onChange={(e) => updateField("interpreter_cost_per_hour_per_language", e.target.value)}
                    />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Крупные мероприятия</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Порог участников
                      </label>
                      <Input
                        type="number"
                        value={currentPricing?.large_event_threshold || 0}
                        onChange={(e) => updateField("large_event_threshold", e.target.value)}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Количество участников, после которого применяется повышающий коэффициент
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Множитель цены
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        value={currentPricing?.large_event_multiplier || 0}
                        onChange={(e) => updateField("large_event_multiplier", e.target.value)}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Например: 1.5 = +50% к цене
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handlePricingSave}
                    disabled={createPricingMutation.isPending || updatePricingMutation.isPending}
                    className="bg-violet-600 hover:bg-violet-700 gap-2"
                  >
                    {(createPricingMutation.isPending || updatePricingMutation.isPending) ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    Сохранить настройки
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Telegram Settings Tab */}
          <TabsContent value="telegram" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Telegram Integration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-3">How to set up:</h3>
                  <ol className="text-blue-800 space-y-2 text-sm list-decimal list-inside">
                    <li>Create a Telegram bot with <a href="https://t.me/botfather" className="underline font-semibold">@BotFather</a> (send /newbot)</li>
                    <li>Copy the bot token from BotFather</li>
                    <li>Get your Chat ID: message your bot, then visit <code className="bg-white px-2 py-1 rounded">https://api.telegram.org/bot&lt;YOUR_TOKEN&gt;/getUpdates</code></li>
                    <li>Paste both values below and save</li>
                  </ol>
                </div>

                {/* Telegram Token */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telegram Bot Token
                  </label>
                  <Input
                    type="password"
                    value={telegramToken}
                    onChange={(e) => setTelegramToken(e.target.value)}
                    placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
                    className="w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">Format: numbers:letters-numbers</p>
                </div>

                {/* Chat ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telegram Chat ID
                  </label>
                  <Input
                    type="text"
                    value={telegramChatId}
                    onChange={(e) => setTelegramChatId(e.target.value)}
                    placeholder="-1001234567890"
                    className="w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">Can be a personal ID (123456) or group/channel ID (-1001234567890)</p>
                </div>

                {/* Status Messages */}
                {telegramSaveStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <p className="text-green-800">Settings saved successfully!</p>
                  </div>
                )}

                {telegramSaveStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <p className="text-red-800">Error saving settings. Please try again.</p>
                  </div>
                )}

                {/* Save Button */}
                <Button
                  onClick={handleTelegramSave}
                  disabled={!telegramToken || !telegramChatId || saveTelegramMutation.isPending}
                  className="w-full bg-violet-600 hover:bg-violet-700 py-2 h-10"
                >
                  {saveTelegramMutation.isPending ? 'Saving...' : 'Save Settings'}
                </Button>

                {/* Info */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-600">
                  <p className="font-semibold mb-2">What happens next:</p>
                  <p>Quiz submissions will automatically be sent to your Telegram chat with event details and contact information.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}