// decisions.json 类型定义 & 验证
// 用于 /design-vibe 输出和 /design-lock 输入之间的类型安全

export interface DesignDecisions {
  version: string;
  phase: "context-done" | "visual-done" | "components-done" | "complete" | "locked";
  project: {
    name: string;
    industry: string;
    description: string;
  };
  context: {
    userPersona: string;
    dailyHours: string;
    coreOps: string[];
    reference: string;
    priority: string;
  };
  visual: {
    style: string;
    styleDescription: string;
    primaryColor: string;
    primaryColorName: string;
    fontSans: string;
    fontMono: string;
    density: string;
    radius: string;
  };
  theme: {
    defaultMode: string;
    lightModeAvailable: boolean;
    darkModeAvailable: boolean;
    brandMultiTheme: boolean;
  };
  selectedComponents: {
    L5: string[];
    L6: string[];
    L7: string[];
    L8: string[];
    L9: string;
  };
  pages: { name: string; layout: string; description?: string }[];
  motion: {
    tier: string;
    hoverDuration: string;
    entranceDuration: string;
    staggerLimit: number;
    useFramerMotion: boolean;
  };
}

export function validateDecisions(data: any): data is DesignDecisions {
  if (!data?.visual?.primaryColor) return false;
  if (!data?.visual?.fontSans) return false;
  if (!data?.selectedComponents?.L5) return false;
  if (!data?.motion?.tier) return false;
  return true;
}

export const DEFAULT_DECISIONS: Partial<DesignDecisions> = {
  version: "1.0",
  theme: { defaultMode: "light", lightModeAvailable: true, darkModeAvailable: true, brandMultiTheme: false },
  selectedComponents: { L5: ["button","input","select","card","badge","table","dialog","sheet","tabs","dropdown","tooltip","toast","progress","skeleton","avatar","checkbox","switch","command","calendar","file-upload"], L6: ["1-inline-chat"], L7: ["general","analytics"], L8: ["header-content","sidebar-content"], L9: "subtle" },
  motion: { tier: "subtle", hoverDuration: "200ms", entranceDuration: "300ms", staggerLimit: 3, useFramerMotion: true },
};
