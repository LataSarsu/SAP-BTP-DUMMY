/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zptpschedummy/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
