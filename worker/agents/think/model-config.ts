import { ModelSize, type AIModelConfig } from '../inferutils/config.types';

export const THINK_MODEL_ID = 'ocg/muse-ember-1.1';

export const THINK_MODEL_CONFIG: AIModelConfig = {
	name: '9Router Muse Ember 1.1',
	size: ModelSize.REGULAR,
	provider: '9router',
	creditCost: 5,
	contextSize: 1_048_576,
	directOverride: true,
};
