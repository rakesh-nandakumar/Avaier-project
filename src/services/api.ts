import type {
  BorrowerPipeline,
  BorrowerDetail,
  BrokerInfo,
  OnboardingWorkflow,
  ApiResponse,
} from "@/types";

// Mock API responses based on the provided sample data
const mockPipelineData: BorrowerPipeline = {
  new: [
    {
      id: "1",
      name: "Sarah Dunn",
      loan_type: "Home Loan",
      amount: 300000,
      status: "Renew",
    },
    {
      id: "3",
      name: "Lisa Carter",
      loan_type: "Home Loan",
      amount: 450000,
      status: "New",
    },
  ],
  in_review: [
    {
      id: "2",
      name: "Alan Matthews",
      loan_type: "Personal Loan",
      amount: 20000,
      status: "In Review",
    },
  ],
  approved: [],
};

const mockBorrowerDetail: BorrowerDetail = {
  id: "1",
  name: "Sarah Dunn",
  email: "sarah.dunn@example.com",
  phone: "(355)123-4557",
  loan_type: "Home Loan",
  amount: 300000,
  loan_amount: 300000,
  status: "In Review",
  employment: "At Tech Company",
  income: 120000,
  existing_loan: 240000,
  credit_score: 720,
  source_of_funds: "Declared",
  risk_signal: "Missing Source of Funds declaration",
  ai_flags: [
    "Income Inconsistent with Bank statements",
    "High Debt-to-Income Ratio detected",
  ],
};

const mockBrokerInfo: BrokerInfo = {
  name: "Robert Turner",
  deals: 16,
  approval_rate: "75%",
  pending: 7660,
};

const mockOnboardingWorkflow: OnboardingWorkflow = {
  steps: [
    "Deal Intake",
    "IDV & Credit Check",
    "Document Upload",
    "AI Validation",
    "Credit Committee",
    "Approval & Docs",
    "Funder Syndication",
  ],
};

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiService = {
  async getBorrowerPipeline(): Promise<BorrowerPipeline> {
    await delay(300);
    return mockPipelineData;
  },

  async getBorrowerDetail(id: string): Promise<BorrowerDetail> {
    await delay(300);
    // In a real app, you'd filter by ID
    return { ...mockBorrowerDetail, id };
  },

  async requestDocuments(id: string): Promise<ApiResponse<null>> {
    await delay(500);
    console.log(`Requesting documents for borrower ${id}`);
    return { success: true, message: "Documents requested." };
  },

  async sendToValuer(id: string): Promise<ApiResponse<null>> {
    await delay(500);
    console.log(`Sending to valuer for borrower ${id}`);
    return { success: true, message: "Valuer notified." };
  },

  async approveLoan(id: string): Promise<ApiResponse<null>> {
    await delay(500);
    console.log(`Approving loan for borrower ${id}`);
    return { success: true, message: "Loan approved." };
  },

  async escalateToCommittee(id: string): Promise<ApiResponse<null>> {
    await delay(500);
    console.log(`Escalating to Credit Committee for borrower ${id}`);
    return { success: true, message: "Escalated to Credit Committee." };
  },

  async getBrokerInfo(_id: string): Promise<BrokerInfo> {
    await delay(300);
    return mockBrokerInfo;
  },

  async getOnboardingWorkflow(): Promise<OnboardingWorkflow> {
    await delay(300);
    return mockOnboardingWorkflow;
  },
};
