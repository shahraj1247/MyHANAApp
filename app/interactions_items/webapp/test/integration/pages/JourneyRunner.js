sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"interactionsitems/test/integration/pages/Interactions_HeaderList",
	"interactionsitems/test/integration/pages/Interactions_HeaderObjectPage",
	"interactionsitems/test/integration/pages/Interactions_ItemsObjectPage"
], function (JourneyRunner, Interactions_HeaderList, Interactions_HeaderObjectPage, Interactions_ItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('interactionsitems') + '/test/flpSandbox.html#interactionsitems-tile',
        pages: {
			onTheInteractions_HeaderList: Interactions_HeaderList,
			onTheInteractions_HeaderObjectPage: Interactions_HeaderObjectPage,
			onTheInteractions_ItemsObjectPage: Interactions_ItemsObjectPage
        },
        async: true
    });

    return runner;
});

