"use client";

import AgentExample from "@repo/examples/agent";
import ArtifactExample from "@repo/examples/artifact";
import AttachmentsExample from "@repo/examples/attachments";
import AttachmentsInlineExample from "@repo/examples/attachments-inline";
import AttachmentsListExample from "@repo/examples/attachments-list";
import AudioPlayerExample from "@repo/examples/audio-player";
import ChainOfThoughtExample from "@repo/examples/chain-of-thought";
import CheckpointExample from "@repo/examples/checkpoint";
import CodeBlockExample from "@repo/examples/code-block";
import CodeBlockDarkExample from "@repo/examples/code-block-dark";
import CommitExample from "@repo/examples/commit";
import ConfirmationExample from "@repo/examples/confirmation";
import ConfirmationAcceptedExample from "@repo/examples/confirmation-accepted";
import ConfirmationRejectedExample from "@repo/examples/confirmation-rejected";
import ConfirmationRequestExample from "@repo/examples/confirmation-request";
import ContextExample from "@repo/examples/context";
import EnvironmentVariablesExample from "@repo/examples/environment-variables";
import FileTreeExample from "@repo/examples/file-tree";
import FileTreeBasicExample from "@repo/examples/file-tree-basic";
import FileTreeExpandedExample from "@repo/examples/file-tree-expanded";
import FileTreeSelectionExample from "@repo/examples/file-tree-selection";
import ImageExample from "@repo/examples/image";
import InlineCitationExample from "@repo/examples/inline-citation";
import MessageExample from "@repo/examples/message";
import MicSelectorExample from "@repo/examples/mic-selector";
import ModelSelectorExample from "@repo/examples/model-selector";
import OpenInChatExample from "@repo/examples/open-in-chat";
import PackageInfoExample from "@repo/examples/package-info";
import PlanExample from "@repo/examples/plan";
import PromptInputExample from "@repo/examples/prompt-input";
import PromptInputCursorExample from "@repo/examples/prompt-input-cursor";
import PromptInputTooltipExample from "@repo/examples/prompt-input-tooltip";
import QueueExample from "@repo/examples/queue";
import QueuePromptInputExample from "@repo/examples/queue-prompt-input";
import ReasoningExample from "@repo/examples/reasoning";
import SandboxExample from "@repo/examples/sandbox";
import SchemaDisplayExample from "@repo/examples/schema-display";
import SchemaDisplayBasicExample from "@repo/examples/schema-display-basic";
import ShimmerExample from "@repo/examples/shimmer";
import ShimmerDurationExample from "@repo/examples/shimmer-duration";
import ShimmerElementsExample from "@repo/examples/shimmer-elements";
import SnippetExample from "@repo/examples/snippet";
import SnippetPlainExample from "@repo/examples/snippet-plain";
import SourcesExample from "@repo/examples/sources";
import SourcesCustomExample from "@repo/examples/sources-custom";
import SpeechInputExample from "@repo/examples/speech-input";
import StackTraceExample from "@repo/examples/stack-trace";
import StackTraceCollapsedExample from "@repo/examples/stack-trace-collapsed";
import StackTraceNoInternalExample from "@repo/examples/stack-trace-no-internal";
import SuggestionExample from "@repo/examples/suggestion";
import SuggestionInputExample from "@repo/examples/suggestion-input";
import TaskExample from "@repo/examples/task";
import TerminalExample from "@repo/examples/terminal";
import TerminalBasicExample from "@repo/examples/terminal-basic";
import TestResultsExample from "@repo/examples/test-results";
import TestResultsBasicExample from "@repo/examples/test-results-basic";
import TestResultsErrorsExample from "@repo/examples/test-results-errors";
import TestResultsSuitesExample from "@repo/examples/test-results-suites";
import ToolExample from "@repo/examples/tool";
import ToolInputAvailableExample from "@repo/examples/tool-input-available";
import ToolInputStreamingExample from "@repo/examples/tool-input-streaming";
import ToolOutputAvailableExample from "@repo/examples/tool-output-available";
import ToolOutputErrorExample from "@repo/examples/tool-output-error";
import TranscriptionExample from "@repo/examples/transcription";
import VoiceSelectorExample from "@repo/examples/voice-selector";

type ComponentEntry = {
  name: string;
  component: React.ComponentType;
};

type Category = {
  title: string;
  components: ComponentEntry[];
};

const categories: Category[] = [
  {
    title: "Chatbot",
    components: [
      { name: "Agent", component: AgentExample },
      { name: "Chain of Thought", component: ChainOfThoughtExample },
      { name: "Checkpoint", component: CheckpointExample },
      { name: "Confirmation (All States)", component: ConfirmationExample },
      { name: "Confirmation — Request", component: ConfirmationRequestExample },
      { name: "Confirmation — Accepted", component: ConfirmationAcceptedExample },
      { name: "Confirmation — Rejected", component: ConfirmationRejectedExample },
      { name: "Context Window", component: ContextExample },
      { name: "Inline Citation", component: InlineCitationExample },
      { name: "Message", component: MessageExample },
      { name: "Model Selector", component: ModelSelectorExample },
      { name: "Plan", component: PlanExample },
      { name: "Prompt Input", component: PromptInputExample },
      { name: "Prompt Input (Cursor)", component: PromptInputCursorExample },
      { name: "Prompt Input (Tooltip)", component: PromptInputTooltipExample },
      { name: "Queue", component: QueueExample },
      { name: "Queue + Prompt Input", component: QueuePromptInputExample },
      { name: "Reasoning", component: ReasoningExample },
      { name: "Shimmer", component: ShimmerExample },
      { name: "Shimmer (Duration)", component: ShimmerDurationExample },
      { name: "Shimmer (Elements)", component: ShimmerElementsExample },
      { name: "Sources", component: SourcesExample },
      { name: "Sources (Custom)", component: SourcesCustomExample },
      { name: "Suggestion", component: SuggestionExample },
      { name: "Suggestion + Input", component: SuggestionInputExample },
      { name: "Task", component: TaskExample },
      { name: "Tool (All States)", component: ToolExample },
      { name: "Tool — Input Streaming", component: ToolInputStreamingExample },
      { name: "Tool — Input Available", component: ToolInputAvailableExample },
      { name: "Tool — Output Available", component: ToolOutputAvailableExample },
      { name: "Tool — Output Error", component: ToolOutputErrorExample },
      { name: "Attachments (Grid)", component: AttachmentsExample },
      { name: "Attachments (Inline)", component: AttachmentsInlineExample },
      { name: "Attachments (List)", component: AttachmentsListExample },
    ],
  },
  {
    title: "Code",
    components: [
      { name: "Artifact", component: ArtifactExample },
      { name: "Code Block", component: CodeBlockExample },
      { name: "Code Block (Dark)", component: CodeBlockDarkExample },
      { name: "Commit", component: CommitExample },
      { name: "Environment Variables", component: EnvironmentVariablesExample },
      { name: "File Tree", component: FileTreeExample },
      { name: "File Tree (Basic)", component: FileTreeBasicExample },
      { name: "File Tree (Expanded)", component: FileTreeExpandedExample },
      { name: "File Tree (Selection)", component: FileTreeSelectionExample },
      { name: "Package Info", component: PackageInfoExample },
      { name: "Sandbox", component: SandboxExample },
      { name: "Schema Display", component: SchemaDisplayExample },
      { name: "Schema Display (Basic)", component: SchemaDisplayBasicExample },
      { name: "Snippet", component: SnippetExample },
      { name: "Snippet (Plain)", component: SnippetPlainExample },
      { name: "Stack Trace", component: StackTraceExample },
      { name: "Stack Trace (Collapsed)", component: StackTraceCollapsedExample },
      { name: "Stack Trace (No Internal)", component: StackTraceNoInternalExample },
      { name: "Terminal", component: TerminalExample },
      { name: "Terminal (Basic)", component: TerminalBasicExample },
      { name: "Test Results", component: TestResultsExample },
      { name: "Test Results (Basic)", component: TestResultsBasicExample },
      { name: "Test Results (Errors)", component: TestResultsErrorsExample },
      { name: "Test Results (Suites)", component: TestResultsSuitesExample },
    ],
  },
  {
    title: "Voice",
    components: [
      { name: "Audio Player", component: AudioPlayerExample },
      { name: "Mic Selector", component: MicSelectorExample },
      { name: "Speech Input", component: SpeechInputExample },
      { name: "Transcription", component: TranscriptionExample },
      { name: "Voice Selector", component: VoiceSelectorExample },
    ],
  },
  {
    title: "Utilities",
    components: [
      { name: "Image", component: ImageExample },
      { name: "Open In Chat", component: OpenInChatExample },
    ],
  },
];

const ComponentCard = ({
  name,
  component: Component,
}: ComponentEntry) => (
  <div className="rounded-lg border bg-background overflow-hidden">
    <div className="border-b bg-muted/50 px-4 py-2">
      <span className="text-sm font-medium text-muted-foreground">{name}</span>
    </div>
    <div className="p-4 overflow-auto max-h-[500px]">
      <Component />
    </div>
  </div>
);

const ShowcasePage = () => (
  <div className="container mx-auto max-w-7xl px-4 py-12">
    <div className="mb-12">
      <h1 className="text-4xl font-bold tracking-tight mb-3">Component Showcase</h1>
      <p className="text-muted-foreground text-lg">
        All AI Elements components rendered live. {categories.reduce((acc, c) => acc + c.components.length, 0)} components across {categories.length} categories.
      </p>
    </div>

    <div className="space-y-16">
      {categories.map((category) => (
        <section key={category.title}>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-semibold">{category.title}</h2>
            <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {category.components.length} components
            </span>
          </div>
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {category.components.map((entry) => (
              <ComponentCard key={entry.name} {...entry} />
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default ShowcasePage;
