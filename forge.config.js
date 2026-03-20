const path = require('path'); // eslint-disable-line @typescript-eslint/no-var-requires

module.exports = {
	packagerConfig: {
		name: 'electron-test',
		productName: 'electron-test',
		executableName: 'electron-test',
	},
	makers: [
		{
			name: '@electron-forge/maker-squirrel',
				config: {
					name: 'electron-test'
				}
		},
		{
			name: '@electron-forge/maker-zip',
			platforms: [
				'darwin'
			]
		},
		{
			name: '@electron-forge/maker-deb',
			config: {}
		},
		{
			name: '@electron-forge/maker-rpm',
			config: {}
		}
	]
};


