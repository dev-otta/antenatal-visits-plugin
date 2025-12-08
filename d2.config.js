const config = {
    type: 'app',
    name: 'ANC Contact Date Calculator',
    title: 'ANC Contact Date Calculator',
    description: 'Calculate antenatal care contact dates based on Last Menstrual Period (LMP) and gestational age',
    
    entryPoints: {
        app: './src/App.tsx',
        plugin: './src/Plugin.tsx',
    },

    pluginType: 'TRACKER_DASHBOARD_WIDGET',
}

module.exports = config
