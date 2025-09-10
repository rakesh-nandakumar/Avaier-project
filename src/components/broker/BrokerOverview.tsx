import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Clock,
  Loader2,
} from "lucide-react";
import { useAppStore } from "@/store";
import { apiService } from "@/services/api";

export function BrokerOverview() {
  const {
    brokerInfo,
    onboardingWorkflow,
    isAiAssistantEnabled,
    isLoading,
    setBrokerInfo,
    setOnboardingWorkflow,
    setIsLoading,
    toggleAiAssistant,
  } = useAppStore();

  useEffect(() => {
    const loadBrokerData = async () => {
      setIsLoading(true);
      try {
        const [broker, workflow] = await Promise.all([
          apiService.getBrokerInfo("1"),
          apiService.getOnboardingWorkflow(),
        ]);
        setBrokerInfo(broker);
        setOnboardingWorkflow(workflow);
      } catch (error) {
        console.error("Failed to load broker data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadBrokerData();
  }, [setBrokerInfo, setOnboardingWorkflow, setIsLoading]);

  const handleContact = (method: string) => {
    console.log(`Contacting broker via ${method}`);
  };

  if (isLoading && !brokerInfo) {
    return (
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-16 bg-gray-200 rounded"></div>
              <div className="h-16 bg-gray-200 rounded"></div>
              <div className="h-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl">Broker Overview</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 sm:space-y-6 overflow-y-auto">
        {/* Broker Info */}
        {brokerInfo && (
          <>
            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 truncate">
                {brokerInfo.name}
              </h3>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-3 sm:mb-4">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-primary">
                    {brokerInfo.deals}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    Deals
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-green-600">
                    {brokerInfo.approval_rate}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    Approval
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-orange-600">
                    ${(brokerInfo.pending / 1000).toFixed(1)}k
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    Pending
                  </div>
                </div>
              </div>

              {/* Contact Buttons */}
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleContact("call")}
                  className="flex-1 text-xs sm:text-sm"
                >
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Call
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleContact("email")}
                  className="flex-1 text-xs sm:text-sm"
                >
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Email
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleContact("chat")}
                  className="flex-1 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Chat
                </Button>
              </div>
            </div>

            <Separator />
          </>
        )}

        {/* Onboarding Workflow */}
        <div className="space-y-3 sm:space-y-4">
          <h4 className="font-semibold text-sm sm:text-base">
            Onboarding Workflow
          </h4>

          {onboardingWorkflow ? (
            <div className="space-y-2 sm:space-y-3">
              {onboardingWorkflow.steps.map((step, index) => (
                <div key={index} className="flex items-center gap-2 sm:gap-3">
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-primary text-primary text-xs flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-xs sm:text-sm truncate">{step}</span>
                    {index < 3 ? (
                      <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
                    ) : index === 3 ? (
                      <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 animate-spin flex-shrink-0" />
                    ) : (
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="animate-pulse space-y-2">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* AI Assistant Toggle */}
        <div className="space-y-3 sm:space-y-4">
          <h4 className="font-semibold text-sm sm:text-base">AI Assistant</h4>
          <div className="flex items-center space-x-2">
            <Switch
              id="ai-assistant"
              checked={isAiAssistantEnabled}
              onCheckedChange={toggleAiAssistant}
            />
            <Label htmlFor="ai-assistant" className="text-xs sm:text-sm">
              AI Assistant {isAiAssistantEnabled ? "Enabled" : "Disabled"}
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
