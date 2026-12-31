import {MakerDeb} from '@electron-forge/maker-deb';
import {MakerRpm} from '@electron-forge/maker-rpm';
import {MakerSquirrel} from '@electron-forge/maker-squirrel';
import {MakerZIP} from '@electron-forge/maker-zip';

const config = {
	packagerConfig: {
		name: 'electron-test',
		productName: 'electron-test',
		executableName: 'electron-test',
	},
	makers: [
		new MakerSquirrel({
			name: 'electron-test',
		}),
		new MakerZIP({}, ['darwin']),
		new MakerDeb({}),
		new MakerRpm({}),
	],
};

export default config;
