// View1.controller.js
sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/ui/core/format/DateFormat"
], function (Controller, JSONModel, MessageToast, DateFormat) {
  "use strict";

  return Controller.extend("project5.controller.View1", {

    onInit: function () {

     var that = this;

    // Update clock every second
    setInterval(function () {
        var now = new Date();

        // Format hh:mm:ss AM/PM
        var timeString = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

        // Set text to UI
        that.byId("liveClock").setText(timeString);
    }, 1000);


      // create view model with default values
      var oViewModel = new JSONModel({
        runnerId: "",
        campaignNo: "",
        repairStatus: "",    // e.g. "OK"/"NOK"
        majorMinor: "",
        minorRepairStatus: "",
        prodLine1: null,
        prodLine2: null,
        errLine1: null,
        errLine2: null,
        remarks: "",
        // date/time display fields
        displayDate: this._formatDate(new Date()),
        displayTime: this._formatTime(new Date())
      });

      this.getView().setModel(oViewModel, "viewModel");
    },

    


    /**
     * Simple date formatter - returns DD.MM.YYYY (matching mockup).
     * @param {Date} oDate
     * @returns {string}
     */
    _formatDate: function (oDate) {
      if (!oDate) { return ""; }
      var oDF = DateFormat.getDateInstance({
        pattern: "dd.MM.yyyy"
      });
      return "DATE-" + oDF.format(oDate);
    },

    /**
     * Simple time formatter - returns hh.mm AM/PM (matching mockup).
     * @param {Date} oDate
     * @returns {string}
     */
    _formatTime: function (oDate) {
      if (!oDate) { return ""; }
      var oTF = DateFormat.getTimeInstance({
        pattern: "hh.mm a"
      });
      return "TIME-" + oTF.format(oDate);
    },

    /**
     * Public method to refresh the date/time shown in the chips.
     * Call this if you want to update time after initial load.
     */
     onCampaignChange: function (oEvent) {
            var oInput = oEvent.getSource();
            var sValue = oEvent.getParameter("value");

            // Keep only digits
            var sDigitsOnly = sValue.replace(/\D/g, "");

            if (sValue !== sDigitsOnly) {
                // User tried to enter non-numeric characters
                oInput.setValueState(ValueState.Error);
                oInput.setValueStateText("Only numbers are allowed for Campaign No.");

                // If you want to auto-correct to digits only:
                oInput.setValue(sDigitsOnly);
            } else {
                // Valid numeric input
                oInput.setValueState(ValueState.None);
                oInput.setValueStateText("");
            }
        },

    onRefreshTime: function () {
      var oModel = this.getView().getModel("viewModel");
      if (!oModel) { return; }

      var oNow = new Date();
      oModel.setProperty("/displayDate", this._formatDate(oNow));
      oModel.setProperty("/displayTime", this._formatTime(oNow));
    },
    
     

    /**
     * Example Save handler: gather model data and do something (send to backend).
     * Currently shows a MessageToast and logs payload to console.
     */
    onSave: function () {
      var oModel = this.getView().getModel("viewModel");
      if (!oModel) { return; }

      var oPayload = oModel.getData();
      // TODO: replace with OData / fetch / AJAX call to backend
      console.log("Saving payload:", oPayload);

      MessageToast.show("Saved (placeholder). Check console for payload.");
    },

    /**
     * Clear form - resets most fields to defaults.
     */
    onClear: function () {
      var oModel = this.getView().getModel("viewModel");
      if (!oModel) { return; }

      oModel.setData({
        runnerId: "",
        campaignNo: "",
        repairStatus: "",
        majorMinor: "",
        minorRepairStatus: "",
        prodLine1: null,
        prodLine2: null,
        errLine1: null,
        errLine2: null,
        remarks: "",
        displayDate: this._formatDate(new Date()),
        displayTime: this._formatTime(new Date())
      });

      MessageToast.show("Form cleared.");
    }

  });
});
