module.exports = {
    name: "Coopers Asphalt LLC",
    email: "coopersasphalt1979@yahoo.com",
    phoneForTel: "+16108493671",
    phoneFormatted: "(610) 849-3671",
    address: {
        lineOne: "",
        lineTwo: "",
        city: "Breinigsville",
        state: "PA",
        zip: "18031",
        country: "US",
        mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d774996.2996851949!2d-76.5546715672007!3d40.64467103898695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c4332be258c6cd%3A0x226c850361b5a4f4!2sCooper%20Asphalt%20LLC!5e0!3m2!1sen!2sus!4v1786492726400!5m2!1sen!2sus",
    },
    socials: {
        facebook: "https://www.facebook.com/CooperAsphalt1979/",
        instagram: "https://www.instagram.com/cooperasphaltpa.llc?fbclid=IwY2xjawTgxhdleHRuA2FlbQIxMABicmlkETE1a2RNckJKMmJ6akQwSE14c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHk_tieBmw6873_77I-69gZ2XAXi54CJToRClh6txBp44HWJgT2yV664QGocN_aem_tULETGsMmXbwMyiCTda8PQ",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://www.cooperasphaltllc.com",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};
