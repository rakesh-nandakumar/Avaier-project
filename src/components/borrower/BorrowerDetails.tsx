import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  AlertTriangle,
  FileText,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useAppStore } from "@/store";
import { apiService } from "@/services/api";

export function BorrowerDetails() {
  const { activeBorrower, isLoading } = useAppStore();
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const handleAction = async (action: string, borrowerId: string) => {
    setActionLoading(action);
    try {
      let response;
      switch (action) {
        case "request-docs":
          response = await apiService.requestDocuments(borrowerId);
          break;
        case "send-valuer":
          response = await apiService.sendToValuer(borrowerId);
          break;
        case "approve":
          response = await apiService.approveLoan(borrowerId);
          break;
        case "escalate":
          response = await apiService.escalateToCommittee(borrowerId);
          break;
        default:
          return;
      }

      if (response.success) {
        console.log(`${action} successful:`, response.message);
      }
    } catch (error) {
      console.error(`${action} failed:`, error);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-green-100 text-green-800";
      case "In Review":
        return "bg-blue-100 text-blue-800";
      case "Renew":
        return "bg-yellow-100 text-yellow-800";
      case "Approved":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-6">
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!activeBorrower) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center text-muted-foreground">
            <FileText className="mx-auto h-12 w-12 mb-4" />
            <p>Select a borrower to view details</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3 sm:pb-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg sm:text-xl font-bold truncate">
              {activeBorrower.name}
            </CardTitle>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-2 text-xs sm:text-sm text-muted-foreground">
              <span className="truncate">{activeBorrower.email}</span>
              <span className="truncate">{activeBorrower.phone}</span>
              <span className="font-medium">
                ${activeBorrower.loan_amount.toLocaleString()}
              </span>
            </div>
          </div>
          <Badge
            className={`${getStatusColor(activeBorrower.status)} flex-shrink-0`}
            variant="secondary"
          >
            {activeBorrower.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-6">
        {/* AI Explainability Section */}
        <Accordion type="single" collapsible defaultValue="ai-explainability">
          <AccordionItem value="ai-explainability">
            <AccordionTrigger className="text-base font-semibold">
              <div className="flex items-center gap-2">
                AI Explainability
                {activeBorrower.ai_flags.length > 0 && (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3">
                {activeBorrower.ai_flags.map((flag, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0" />
                    <span className="text-sm text-red-800">{flag}</span>
                  </div>
                ))}

                <div className="space-y-2 mt-4">
                  {/* First row: Request Docs and Send to Valuer */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm flex-1"
                      onClick={() =>
                        handleAction("request-docs", activeBorrower.id)
                      }
                      disabled={actionLoading === "request-docs"}
                    >
                      <FileText className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      {actionLoading === "request-docs"
                        ? "Requesting..."
                        : "Request Docs"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm flex-1"
                      onClick={() =>
                        handleAction("send-valuer", activeBorrower.id)
                      }
                      disabled={actionLoading === "send-valuer"}
                    >
                      <Send className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      {actionLoading === "send-valuer"
                        ? "Sending..."
                        : "Send to Valuer"}
                    </Button>
                  </div>
                  
                  {/* Second row: Approve button full width */}
                  <Button
                    size="sm"
                    className="text-xs sm:text-sm w-full"
                    onClick={() => handleAction("approve", activeBorrower.id)}
                    disabled={actionLoading === "approve"}
                  >
                    <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    {actionLoading === "approve" ? "Approving..." : "Approve"}
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Separator />

        {/* Loan Summary */}
        <div className="space-y-3 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-semibold">Loan Summary</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Employment</p>
              <p className="font-medium">{activeBorrower.employment}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Income</p>
              <p className="font-medium">
                ${activeBorrower.income.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Existing Loan</p>
              <p className="font-medium">
                ${activeBorrower.existing_loan.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Credit Score</p>
              <p className="font-medium">{activeBorrower.credit_score}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Source of Funds</p>
              <p className="font-medium">{activeBorrower.source_of_funds}</p>
            </div>
          </div>

          {/* Risk Signal */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">
                Risk Signal
              </span>
            </div>
            <p className="text-sm text-yellow-700 mt-1">
              {activeBorrower.risk_signal}
            </p>
          </div>

          {/* Escalate Button */}
          <Button
            className="w-full"
            size="lg"
            onClick={() => handleAction("escalate", activeBorrower.id)}
            disabled={actionLoading === "escalate"}
          >
            <AlertTriangle className="h-5 w-5 mr-2" />
            {actionLoading === "escalate"
              ? "Escalating..."
              : "Escalate to Credit Committee"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
