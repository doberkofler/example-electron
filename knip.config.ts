import {type KnipConfig} from 'knip';

const config: KnipConfig = {
	treatConfigHintsAsErrors: true,
	entry: ['src/preload.mts'],
};

export default config;
