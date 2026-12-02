import sharedConfig from "@christophergerardy778/common/prettier";

export default {
  ...sharedConfig,
  importOrder: [
    "^node:",
    "^@server/",
    "^@core/",
    "^@ui/",
    "<THIRD_PARTY_MODULES>",
    "^(?:\\.\\./)*(?:\\./)?core/",
    "^(?:\\.\\./)*(?:\\./)?server/",
    "^(?:\\.\\./)+",
    "^\\./",
  ],
};
