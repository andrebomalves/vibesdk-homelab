import { 
    AgentActionKey, 
    AgentConfig, 
    AgentConstraintConfig, 
    AIModels,
    AllModels,
    LiteModels,
    RegularModels,
} from "./config.types";
import { env } from 'cloudflare:workers';

// Common configs - these are good defaults
const COMMON_AGENT_CONFIGS = {
    screenshotAnalysis: {
        name: AIModels.DISABLED,
        reasoning_effort: 'medium' as const,
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    realtimeCodeFixer: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'low' as const,
        max_tokens: 32000,
        temperature: 0.2,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    fastCodeFixer: {
        name: AIModels.DISABLED,
        reasoning_effort: undefined,
        max_tokens: 64000,
        temperature: 0.0,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
    },
    templateSelection: {
        name: AIModels.NINEROUTER_CLAUDE_HAIKU,
        max_tokens: 2000,
        fallbackModel: AIModels.NINEROUTER_CLAUDE_SONNET,
        temperature: 1,
    },
} as const;

const SHARED_IMPLEMENTATION_CONFIG = {
    reasoning_effort: 'low' as const,
    max_tokens: 48000,
    temperature: 1,
    fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
};

//======================================================================================
// ATTENTION! Platform config requires specific API keys and Cloudflare AI Gateway setup.
//======================================================================================
/* 
These are the configs used at build.cloudflare.dev 
You may need to provide API keys for these models in your environment or use 
Cloudflare AI Gateway unified billing for seamless model access without managing multiple keys.
*/
const PLATFORM_AGENT_CONFIG: AgentConfig = {
    ...COMMON_AGENT_CONFIGS,
    blueprint: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'high',
        max_tokens: 20000,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
        temperature: 1.0,
    },
    projectSetup: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'medium',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
    },
    phaseGeneration: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'medium',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    firstPhaseImplementation: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    phaseImplementation: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    conversationalResponse: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'low',
        max_tokens: 4000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    deepDebugger: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'high',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
    },
    fileRegeneration: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'low',
        max_tokens: 16000,
        temperature: 0.0,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    agenticProjectBuilder: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'medium',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
    },
};

//======================================================================================
// Default Gemini-only config (most likely used in your deployment)
//======================================================================================
/* These are the default out-of-the box gemini-only models used when PLATFORM_MODEL_PROVIDERS is not set */
const DEFAULT_AGENT_CONFIG: AgentConfig = {
    ...COMMON_AGENT_CONFIGS,
    templateSelection: {
        name: AIModels.NINEROUTER_CLAUDE_HAIKU,
        max_tokens: 2000,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
        temperature: 0.6,
    },
    blueprint: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'high',
        max_tokens: 64000,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
        temperature: 1,
    },
    projectSetup: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    phaseGeneration: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    firstPhaseImplementation: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    phaseImplementation: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        ...SHARED_IMPLEMENTATION_CONFIG,
    },
    conversationalResponse: {
        name: AIModels.NINEROUTER_DEEPSEEK_FLASH,
        reasoning_effort: 'low',
        max_tokens: 4000,
        temperature: 0,
        fallbackModel: AIModels.NINEROUTER_MUSE_EMBER,
    },
    deepDebugger: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'high',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    fileRegeneration: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'low',
        max_tokens: 32000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
    agenticProjectBuilder: {
        name: AIModels.NINEROUTER_CLAUDE_SONNET,
        reasoning_effort: 'high',
        max_tokens: 8000,
        temperature: 1,
        fallbackModel: AIModels.NINEROUTER_DEEPSEEK_FLASH,
    },
};

export const AGENT_CONFIG: AgentConfig = env.PLATFORM_MODEL_PROVIDERS 
    ? PLATFORM_AGENT_CONFIG 
    : DEFAULT_AGENT_CONFIG;


export const AGENT_CONSTRAINTS: Map<AgentActionKey, AgentConstraintConfig> = new Map([
	['fastCodeFixer', {
		allowedModels: new Set([AIModels.DISABLED]),
		enabled: true,
	}],
	['realtimeCodeFixer', {
		allowedModels: new Set([AIModels.DISABLED]),
		enabled: true,
	}],
	['fileRegeneration', {
		allowedModels: new Set(AllModels),
		enabled: true,
	}],
	['phaseGeneration', {
		allowedModels: new Set(AllModels),
		enabled: true,
	}],
	['projectSetup', {
		allowedModels: new Set([...RegularModels, AIModels.NINEROUTER_MUSE_EMBER]),
		enabled: true,
	}],
	['conversationalResponse', {
		allowedModels: new Set(RegularModels),
		enabled: true,
	}],
	['templateSelection', {
		allowedModels: new Set(LiteModels),
		enabled: true,
	}],
]);