sap.ui.define([
    "sap/m/MessageToast",
    	"sap/ui/model/Filter",
            "sap/ui/model/FilterOperator"


], function(MessageToast,Filter,FilterOperator) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oEvent the event object provided by the event provider.
         */
        onPress: function(oEvent) {
	var oBinding = this.byId("productsTable").getBinding("items"),
				sKey = oEvent.getParameter("key")
            var aFilters = []
			if (sKey === "OK") {
				aFilters.push(
    new Filter("class_data", FilterOperator.EQ, 0)
);
			} else if (sKey === "POOR") {
			aFilters.push(
    new Filter("class_data", FilterOperator.EQ, -1)
);
			} else if (sKey === "EXCELLENT") {
			aFilters.push(
    new Filter("class_data", FilterOperator.EQ, 1)
);
			}

			oBinding.filter(aFilters);      
          }
    };
});
