const config = {
    type: 'app',
    name: 'ANC Visit Date Calculator',
    title: 'ANC Visit Date Calculator',
    description: 'Calculate antenatal care visit dates based on Last Menstrual Period (LMP) and gestational age',
    
    entryPoints: {
        app: './src/App.tsx',
        plugin: './src/Plugin.tsx',
    },

    pluginType: 'TRACKER_DASHBOARD_WIDGET',
}

module.exports = config
