import { create } from "zustand";
import type {
  BorrowerPipeline,
  BorrowerDetail,
  BrokerInfo,
  OnboardingWorkflow,
} from "@/types";

interface AppState {
  // Pipeline data
  pipeline: BorrowerPipeline | null;
  setPipeline: (pipeline: BorrowerPipeline) => void;

  // Active borrower
  activeBorrower: BorrowerDetail | null;
  setActiveBorrower: (borrower: BorrowerDetail) => void;

  // Active tab
  activeTab: "new" | "in_review" | "approved";
  setActiveTab: (tab: "new" | "in_review" | "approved") => void;

  // Broker info
  brokerInfo: BrokerInfo | null;
  setBrokerInfo: (info: BrokerInfo) => void;

  // Onboarding workflow
  onboardingWorkflow: OnboardingWorkflow | null;
  setOnboardingWorkflow: (workflow: OnboardingWorkflow) => void;

  // UI state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // AI Assistant toggle
  isAiAssistantEnabled: boolean;
  toggleAiAssistant: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  pipeline: null,
  activeBorrower: null,
  activeTab: "new",
  brokerInfo: null,
  onboardingWorkflow: null,
  isLoading: false,
  isAiAssistantEnabled: true,

  // Actions
  setPipeline: (pipeline) => set({ pipeline }),
  setActiveBorrower: (borrower) => set({ activeBorrower: borrower }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setBrokerInfo: (info) => set({ brokerInfo: info }),
  setOnboardingWorkflow: (workflow) => set({ onboardingWorkflow: workflow }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  toggleAiAssistant: () =>
    set((state) => ({ isAiAssistantEnabled: !state.isAiAssistantEnabled })),
}));
