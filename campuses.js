/**
 * Preschool ERP demo. This site has one campus.
 *
 * https://nikhilkumarb11-coder.github.io/preschool-erp/
 */
window.LM_DEFAULT_CAMPUS = "demo";

window.LM_CAMPUSES = {
    demo: {
        id: "demo",
        pageTitle: "Preschool ERP",
        brandName: "Preschool ERP",
        campusLabel: "Demo",
        authSubtitle: "Demo campus",
        receiptHeader: "Preschool ERP",
        unlockLabel: "Unlock Preschool ERP",
        passcode: "admin",
        apiUrl: "https://script.google.com/macros/s/AKfycbyaykhdrvyBUCNwruy0IGGpDK4zG14QaoHG1cYurVDww6qMsBIRuIfg7NxygrE6KLha8w/exec",
        logoFile: "Dummy-logo.png",
        stampFile: "Dummy-stamp.jpg",
        logoVersion: "2",
        stampVersion: "1",
        upiId: "",
        upiName: "",
        classes: [
            { code: "PG",  label: "PG",  color: "sky",     legacy: ["DR"] },
            { code: "Nur", label: "Nur", color: "emerald", legacy: ["EW"] },
            { code: "LKG", label: "LKG", color: "amber",   legacy: ["RTF1"] },
            { code: "UKG", label: "UKG", color: "rose",    legacy: ["RTF2"] }
        ]
    }
};
