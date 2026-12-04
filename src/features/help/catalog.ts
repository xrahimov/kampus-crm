import type { Permission } from "@/lib/rbac/permissions";

import type { HelpVideoId } from "./videos";

/**
 * The manual's structure, shared by every language: which articles exist, in
 * what order, who they are for and which screenshot each section shows. The
 * words live in `content/<locale>.ts`, keyed by these ids, so the three
 * languages cannot drift apart without a type error.
 */

/** Audiences a reader can pick on the Help home. Students read from their personal page. */
export const HELP_AUDIENCES = [
  "CEO",
  "BRANCH_MANAGER",
  "ADMIN",
  "CASHIER",
  "TEACHER",
  "STUDENT",
] as const;
export type HelpAudience = (typeof HELP_AUDIENCES)[number];

export const HELP_ARTICLE_IDS = [
  "gettingStarted",
  "dashboard",
  "today",
  "leads",
  "groups",
  "teaching",
  "students",
  "payments",
  "debts",
  "absences",
  "announcements",
  "exams",
  "testsAndCoins",
  "finance",
  "reports",
  "staffAndRoles",
  "settings",
  "integrations",
  "organizations",
  "studentPortal",
  "microphoneCamera",
] as const;
export type HelpArticleId = (typeof HELP_ARTICLE_IDS)[number];

export interface HelpSectionSpec {
  id: string;
  /** The how-to video about this section, played above its picture where the file exists (A-199). */
  video?: HelpVideoId;
  /** File under /help/<locale>/, without extension. */
  screenshot?: string;
  /** Further pictures of the same section, shown after its text. */
  more?: readonly string[];
}

export interface HelpArticleSpec {
  id: HelpArticleId;
  slug: string;
  /** Who the article is written for; the Help home filters by it. */
  audiences: readonly HelpAudience[];
  /** The permission that unlocks the page the article describes; `null` for everyone. */
  permission: Permission | null;
  /** Where the described page lives, for the "Open the page" link. */
  path: string | null;
  /** Readable without signing in (shown from the student's page, or at an address of its own). */
  isPublic?: boolean;
  /** Only the site owner sees the page, so only they see the article (A-108). */
  siteOwner?: boolean;
  sections: readonly HelpSectionSpec[];
}

const STAFF = ["CEO", "BRANCH_MANAGER", "ADMIN", "CASHIER", "TEACHER"] as const;
const MANAGEMENT = ["CEO", "BRANCH_MANAGER", "ADMIN"] as const;

export const HELP_ARTICLES = [
  {
    id: "gettingStarted",
    slug: "getting-started",
    audiences: STAFF,
    permission: null,
    path: "/dashboard",
    sections: [
      { id: "signIn", video: "sign-in", screenshot: "login" },
      { id: "layout", video: "getting-around", screenshot: "dashboard" },
      { id: "search", screenshot: "search" },
      { id: "branchAndLanguage" },
      { id: "notifications", screenshot: "notifications" },
      { id: "summary", screenshot: "assistant-summary" },
      { id: "assistantButton", video: "assistant", screenshot: "assistant-ask" },
      { id: "roles" },
      { id: "views", screenshot: "view-switch", more: ["view-teacher"] },
      { id: "account", screenshot: "account" },
      { id: "mySalary", screenshot: "my-salary" },
      { id: "help", screenshot: "help" },
    ],
  },
  {
    id: "dashboard",
    slug: "dashboard",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "CASHIER"],
    permission: "dashboard.view",
    path: "/dashboard",
    sections: [
      { id: "setup", screenshot: "setup-checklist" },
      { id: "kpis", video: "dashboard", screenshot: "dashboard-numbers" },
      { id: "schedule", screenshot: "dashboard-schedule" },
      { id: "forecast", screenshot: "forecast" },
      { id: "finance" },
    ],
  },
  {
    id: "leads",
    slug: "leads",
    audiences: MANAGEMENT,
    permission: "leads.view",
    path: "/leads",
    sections: [
      { id: "board", video: "leads", screenshot: "leads" },
      { id: "addLead", screenshot: "lead-form" },
      { id: "workLeads" },
      { id: "followUp", screenshot: "calls-today" },
      { id: "trials", screenshot: "trial-form" },
      { id: "toGroup", screenshot: "leads-to-group" },
      { id: "waitlist", screenshot: "waitlist" },
      { id: "inbox" },
      { id: "sources", screenshot: "lead-sources" },
      { id: "forms", screenshot: "web-form" },
    ],
  },
  {
    id: "groups",
    slug: "groups",
    audiences: STAFF,
    permission: "groups.view",
    path: "/groups",
    sections: [
      { id: "list", screenshot: "groups" },
      { id: "create", video: "groups", screenshot: "group-form" },
      { id: "detail", screenshot: "group-detail" },
      { id: "members", screenshot: "group-members" },
      { id: "tabs", screenshot: "group-packages" },
      { id: "changes" },
      { id: "timetable", video: "timetable", screenshot: "timetable" },
    ],
  },
  {
    id: "today",
    slug: "today",
    audiences: ["TEACHER", "BRANCH_MANAGER", "ADMIN"],
    permission: "groups.view",
    path: "/today",
    sections: [
      { id: "day", video: "attendance", screenshot: "today" },
      { id: "desk", screenshot: "teacher-desk", more: ["teacher-desk-phone"] },
      { id: "attendance" },
      { id: "homework" },
      { id: "scan", screenshot: "today-scan" },
      { id: "install" },
    ],
  },
  {
    id: "teaching",
    slug: "teaching",
    audiences: ["TEACHER", "BRANCH_MANAGER", "ADMIN"],
    permission: "groups.attendance.mark",
    path: "/groups",
    sections: [
      { id: "day", screenshot: "teacher-groups" },
      { id: "attendance", screenshot: "attendance" },
      { id: "grades", screenshot: "grades" },
      { id: "homework", video: "homework", screenshot: "homework" },
      { id: "checking", screenshot: "checking" },
      { id: "stream", video: "materials-chat", screenshot: "stream" },
      { id: "chat", screenshot: "group-chat" },
      { id: "materials", screenshot: "materials" },
      {
        id: "video",
        video: "video-lesson",
        screenshot: "video-card",
        more: [
          "video-room",
          "video-copy-link",
          "video-show-file",
          "video-whiteboard",
          "video-poll",
        ],
      },
      { id: "links", screenshot: "student-links" },
      { id: "coins" },
      { id: "tests" },
    ],
  },
  {
    id: "students",
    slug: "students",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "CASHIER"],
    permission: "students.view",
    path: "/students",
    sections: [
      { id: "list", screenshot: "students" },
      { id: "bulk", screenshot: "students-bulk" },
      { id: "add", video: "students", screenshot: "student-form" },
      { id: "signInRequests", video: "sign-in-requests", screenshot: "join-requests" },
      { id: "profile", screenshot: "student-profile" },
      { id: "groupsTab" },
      { id: "moreTabs" },
      { id: "familyInstalments" },
      { id: "importExport", screenshot: "students-import" },
      { id: "leaving" },
    ],
  },
  {
    id: "payments",
    slug: "payments",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "CASHIER"],
    permission: "payments.create",
    path: "/settings/payments",
    sections: [
      { id: "balance" },
      { id: "record", video: "payments", screenshot: "payment-dialog" },
      { id: "receipt", screenshot: "receipt" },
      { id: "refund" },
      { id: "openingBalances" },
      { id: "discounts" },
      { id: "log", screenshot: "payments-log" },
      { id: "online" },
    ],
  },
  {
    id: "debts",
    slug: "debtors",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "CASHIER"],
    permission: "payments.create",
    path: "/debts",
    sections: [{ id: "list", screenshot: "debtors" }, { id: "contact" }, { id: "cadence" }],
  },
  {
    id: "absences",
    slug: "absences",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN"],
    permission: "students.update",
    path: "/absences",
    sections: [{ id: "list" }, { id: "contact" }, { id: "rules" }],
  },
  {
    id: "announcements",
    slug: "announcements",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "TEACHER"],
    permission: "announcements.view",
    path: "/announcements",
    sections: [
      { id: "post", video: "announcements", screenshot: "announcement-form" },
      { id: "reach", screenshot: "announcements" },
    ],
  },
  {
    id: "exams",
    slug: "exams",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "TEACHER"],
    permission: "exams.view",
    path: "/exams",
    sections: [
      { id: "list", video: "exams", screenshot: "exams" },
      { id: "groupExam", screenshot: "exam-form" },
      { id: "mockExam" },
      { id: "grading", screenshot: "exam-results" },
    ],
  },
  {
    id: "testsAndCoins",
    slug: "tests-and-coins",
    audiences: ["CEO", "BRANCH_MANAGER", "ADMIN", "TEACHER"],
    permission: "tests.view",
    path: "/settings/tests",
    sections: [
      { id: "bank", video: "tests-coins", screenshot: "question-bank" },
      { id: "tests", screenshot: "tests" },
      { id: "attempts" },
      { id: "coinRules", screenshot: "coin-settings" },
      { id: "giveCoins" },
      { id: "marketplace", screenshot: "coins-report" },
    ],
  },
  {
    id: "finance",
    slug: "finance",
    audiences: ["CEO", "BRANCH_MANAGER", "CASHIER"],
    permission: "finance.view",
    path: "/finance",
    sections: [
      { id: "overview", video: "finance", screenshot: "finance" },
      { id: "plan" },
      { id: "categories", screenshot: "finance-category" },
      { id: "staffMoney" },
      { id: "payroll", screenshot: "payroll" },
      { id: "cashClose", screenshot: "cashdesk" },
    ],
  },
  {
    id: "reports",
    slug: "reports",
    audiences: MANAGEMENT,
    permission: "reports.view",
    path: "/reports",
    sections: [
      { id: "index", video: "reports", screenshot: "reports" },
      { id: "money", screenshot: "report-payments" },
      { id: "students", screenshot: "report-churn" },
      { id: "center" },
      { id: "excel" },
    ],
  },
  {
    id: "staffAndRoles",
    slug: "staff-and-roles",
    audiences: MANAGEMENT,
    permission: "staff.view",
    path: "/settings/staff",
    sections: [
      { id: "teachers", screenshot: "teachers" },
      { id: "add", video: "staff", screenshot: "staff-form" },
      { id: "salary" },
      { id: "roles", screenshot: "roles" },
      { id: "archive" },
    ],
  },
  {
    id: "settings",
    slug: "settings",
    audiences: ["CEO", "BRANCH_MANAGER"],
    permission: "settings.catalog",
    path: "/settings",
    sections: [
      { id: "general", screenshot: "settings-general" },
      { id: "switches" },
      { id: "catalog", video: "courses-rooms", screenshot: "settings-courses" },
      { id: "sms", screenshot: "settings-sms" },
      { id: "receipt" },
      { id: "forms" },
      { id: "logs", screenshot: "settings-logs" },
      { id: "migration", screenshot: "soff-import" },
    ],
  },
  {
    id: "integrations",
    slug: "integrations",
    audiences: ["CEO"],
    permission: "settings.integrations",
    path: "/settings/integrations",
    sections: [
      { id: "overview", video: "integrations", screenshot: "integrations" },
      { id: "sms" },
      { id: "telegram", screenshot: "bot-recipients" },
      { id: "telegramLogin", screenshot: "student-login" },
      { id: "amocrm" },
      { id: "telephony" },
      { id: "faceId" },
      { id: "video" },
      { id: "onlinePayments" },
      { id: "fiscal" },
      { id: "instagram" },
      { id: "ai", screenshot: "assistant" },
      { id: "jobs" },
    ],
  },
  {
    id: "organizations",
    slug: "organizations",
    audiences: ["CEO"],
    permission: "settings.org",
    path: "/settings/organizations",
    siteOwner: true,
    sections: [
      { id: "what" },
      { id: "create", screenshot: "organizations" },
      { id: "domain" },
      { id: "status" },
      { id: "console" },
      { id: "reviewers" },
      { id: "afterwards" },
    ],
  },
  {
    id: "studentPortal",
    slug: "student",
    audiences: ["STUDENT", "TEACHER", "ADMIN"],
    permission: null,
    path: null,
    isPublic: true,
    sections: [
      { id: "link", video: "student-portal", screenshot: "portal" },
      { id: "signIn", screenshot: "student-login" },
      { id: "family", screenshot: "family-page" },
      { id: "lesson", screenshot: "portal-lesson", more: ["portal-video-phone"] },
      { id: "lessons", screenshot: "portal-lessons" },
      { id: "homework", screenshot: "portal-homework" },
      { id: "chat", screenshot: "portal-chat" },
      { id: "materials", screenshot: "portal-materials" },
      { id: "course" },
      { id: "money", screenshot: "portal-money" },
      { id: "tests", screenshot: "portal-tests" },
      { id: "results", screenshot: "portal-results" },
      { id: "stream", screenshot: "portal-stream" },
      { id: "telegram" },
      { id: "weekly" },
    ],
  },
  {
    // When a lesson cannot hear or see someone (A-280): for every reader, on every device.
    id: "microphoneCamera",
    slug: "microphone-camera",
    audiences: HELP_AUDIENCES,
    permission: null,
    path: null,
    isPublic: true,
    sections: [
      { id: "first" },
      { id: "iphone", video: "mic-iphone" },
      { id: "android", video: "mic-android" },
      { id: "phoneBrowser" },
      { id: "computer", video: "mic-computer" },
      { id: "system" },
      { id: "otherApps" },
      { id: "screenShare" },
      { id: "headset" },
      { id: "stillNot" },
    ],
  },
] as const satisfies readonly HelpArticleSpec[];

/** The articles a reader may open: the site owner's one is hidden from everyone else. */
export function readableHelpArticles(siteOwner: boolean): readonly HelpArticleSpec[] {
  return HELP_ARTICLES.filter((a) => !(a as HelpArticleSpec).siteOwner || siteOwner);
}

export const HELP_ARTICLE_BY_SLUG = new Map<string, HelpArticleSpec>(
  HELP_ARTICLES.map((a) => [a.slug, a]),
);

/** Structural ids every language must provide text for. */
export type HelpSectionIds = {
  [A in HelpArticleId]: Extract<
    (typeof HELP_ARTICLES)[number],
    { id: A }
  >["sections"][number]["id"];
};
