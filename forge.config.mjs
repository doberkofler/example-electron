import {MakerDeb} from '@electron-forge/maker-deb';
import {MakerRpm} from '@electron-forge/maker-rpm';
import {MakerSquirrel} from '@electron-forge/maker-squirrel';
import {MakerZIP} from '@electron-forge/maker-zip';

const config = {
	packagerConfig: {
		name: 'example-electron',
		productName: 'example-electron',
		executableName: 'example-electron',
	},
	makers: [
		new MakerSquirrel({
			name: 'example-electron',
		}),
		new MakerZIP({}, ['darwin']),
		new MakerDeb({}),
		new MakerRpm({}),
	],
};

export default config;
