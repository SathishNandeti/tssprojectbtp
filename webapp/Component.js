sap.ui.define([
    "sap/ui/core/UIComponent",
    "project5/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("project5.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            sap.ui.require(["sap/ui/thirdparty/jquery", "sap/ui/dom/includeStylesheet"], 
    function (jQuery, includeStylesheet) {
        includeStylesheet("css/style.css");
        });

            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});