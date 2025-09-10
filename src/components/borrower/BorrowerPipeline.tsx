import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store";
import { apiService } from "@/services/api";
import type { Borrower } from "@/types";

function BorrowerCard({
  borrower,
  isActive,
  onClick,
}: {
  borrower: Borrower;
  isActive: boolean;
  onClick: () => void;
}) {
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

  return (
    <div
      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
        isActive
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50"
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-sm">{borrower.name}</h3>
        <Badge
          className={`text-xs ${getStatusColor(borrower.status)}`}
          variant="secondary"
        >
          {borrower.status}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{borrower.loan_type}</p>
      <p className="text-right font-medium text-sm">
        ${borrower.amount.toLocaleString()}
      </p>
    </div>
  );
}

export function BorrowerPipeline() {
  const {
    pipeline,
    activeTab,
    activeBorrower,
    setPipeline,
    setActiveTab,
    setActiveBorrower,
    setIsLoading,
  } = useAppStore();

  useEffect(() => {
    const loadPipeline = async () => {
      setIsLoading(true);
      try {
        const pipelineData = await apiService.getBorrowerPipeline();
        setPipeline(pipelineData);

        // Set first borrower as active by default
        if (pipelineData.new.length > 0) {
          const firstBorrower = pipelineData.new[0];
          const borrowerDetail = await apiService.getBorrowerDetail(
            firstBorrower.id
          );
          setActiveBorrower(borrowerDetail);
        }
      } catch (error) {
        console.error("Failed to load pipeline:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPipeline();
  }, [setPipeline, setActiveBorrower, setIsLoading]);

  const handleBorrowerClick = async (borrower: Borrower) => {
    if (activeBorrower?.id === borrower.id) return;

    setIsLoading(true);
    try {
      const borrowerDetail = await apiService.getBorrowerDetail(borrower.id);
      setActiveBorrower(borrowerDetail);
    } catch (error) {
      console.error("Failed to load borrower detail:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!pipeline) {
    return (
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getCurrentBorrowers = () => {
    switch (activeTab) {
      case "new":
        return pipeline.new;
      case "in_review":
        return pipeline.in_review;
      case "approved":
        return pipeline.approved;
      default:
        return [];
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Borrower Pipeline</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <Tabs
          value={activeTab}
          onValueChange={(value: string) => setActiveTab(value as any)}
          className="flex-1 flex flex-col"
        >
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="new">New ({pipeline.new.length})</TabsTrigger>
            <TabsTrigger value="in_review">
              In Review ({pipeline.in_review.length})
            </TabsTrigger>
            <TabsTrigger value="approved">
              Approved ({pipeline.approved.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="flex-1 space-y-3 mt-0">
            {pipeline.new.map((borrower) => (
              <BorrowerCard
                key={borrower.id}
                borrower={borrower}
                isActive={activeBorrower?.id === borrower.id}
                onClick={() => handleBorrowerClick(borrower)}
              />
            ))}
          </TabsContent>

          <TabsContent value="in_review" className="flex-1 space-y-3 mt-0">
            {pipeline.in_review.map((borrower) => (
              <BorrowerCard
                key={borrower.id}
                borrower={borrower}
                isActive={activeBorrower?.id === borrower.id}
                onClick={() => handleBorrowerClick(borrower)}
              />
            ))}
          </TabsContent>

          <TabsContent value="approved" className="flex-1 space-y-3 mt-0">
            {pipeline.approved.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                No approved borrowers yet
              </div>
            ) : (
              pipeline.approved.map((borrower) => (
                <BorrowerCard
                  key={borrower.id}
                  borrower={borrower}
                  isActive={activeBorrower?.id === borrower.id}
                  onClick={() => handleBorrowerClick(borrower)}
                />
              ))
            )}
          </TabsContent>
        </Tabs>

        <div className="mt-6 pt-4 border-t">
          <RadioGroup defaultValue="sanitised">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="sanitised" id="sanitised" />
              <Label
                htmlFor="sanitised"
                className="text-xs font-medium uppercase tracking-wider"
              >
                F-SANITISED ACTIVE
              </Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
