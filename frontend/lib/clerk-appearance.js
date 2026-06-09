// Add this appearance prop to <ClerkProvider> in app/layout.js
// <ClerkProvider appearance={clerkAppearance}>

export const clerkAppearance = {
  layout: {
    logoImageUrl: "/logo1.png",
    logoLinkUrl: "/",
    showOptionalFields: false,
    socialButtonsPlacement: "top",
    socialButtonsVariant: "blockButton",
  },
  variables: {
    // Brand colors
    colorPrimary: "#c2410c",
    colorDanger: "#dc2626",
    colorSuccess: "#16a34a",
    colorWarning: "#d97706",

    // Text
    colorText: "#1c1917",
    colorTextSecondary: "#78716c",
    colorTextOnPrimaryBackground: "#ffffff",

    // Backgrounds
    colorBackground: "#fffcf9",
    colorInputBackground: "#ffffff",
    colorInputText: "#1c1917",
    colorShimmer: "#fef3c7",

    // Neutral
    colorNeutral: "#57534e",

    // Shape
    borderRadius: "0.625rem",

    // Typography
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontFamilyButtons: "'DM Sans', system-ui, sans-serif",
    fontSize: "0.9375rem",
    fontWeight: {
      normal: 400,
      medium: 500,
      bold: 600,
    },

    // Spacing
    spacingUnit: "1rem",
  },
  elements: {
    // ── Card / Modal shell ──────────────────────────────
    card: {
      boxShadow:
        "0 8px 40px -8px rgba(28,25,23,0.14), 0 2px 12px -4px rgba(28,25,23,0.08)",
      border: "1px solid rgba(231,229,228,0.8)",
      borderRadius: "1rem",
      padding: "2rem",
      backgroundColor: "#fffcf9",
    },

    // ── Header ──────────────────────────────────────────
    headerTitle: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: "1.5rem",
      fontWeight: "700",
      color: "#1c1917",
      letterSpacing: "-0.02em",
    },
    headerSubtitle: {
      fontSize: "0.875rem",
      color: "#78716c",
      fontWeight: "400",
    },

    // ── Logo ────────────────────────────────────────────
    logoImage: {
      height: "40px",
    },
    logoBox: {
      marginBottom: "0.5rem",
    },

    // ── Social buttons ──────────────────────────────────
    socialButtonsBlockButton: {
      border: "1.5px solid #e7e5e4",
      borderRadius: "0.625rem",
      backgroundColor: "#ffffff",
      color: "#1c1917",
      fontWeight: "500",
      fontSize: "0.875rem",
      padding: "0.625rem 1rem",
      transition: "all 0.2s ease",
      "&:hover": {
        backgroundColor: "#fafaf9",
        borderColor: "#d6d3d1",
        boxShadow: "0 2px 8px rgba(28,25,23,0.06)",
      },
    },

    // ── Divider ─────────────────────────────────────────
    dividerLine: {
      backgroundColor: "#e7e5e4",
    },
    dividerText: {
      color: "#a8a29e",
      fontSize: "0.75rem",
      fontWeight: "500",
    },

    // ── Form labels ─────────────────────────────────────
    formFieldLabel: {
      fontSize: "0.8125rem",
      fontWeight: "500",
      color: "#57534e",
      marginBottom: "0.375rem",
    },

    // ── Inputs ──────────────────────────────────────────
    formFieldInput: {
      border: "1.5px solid #e7e5e4",
      borderRadius: "0.625rem",
      backgroundColor: "#ffffff",
      color: "#1c1917",
      fontSize: "0.9375rem",
      padding: "0.625rem 0.875rem",
      transition: "border-color 0.2s, box-shadow 0.2s",
      "&:focus": {
        borderColor: "#c2410c",
        boxShadow: "0 0 0 3px rgba(194,65,12,0.12)",
        outline: "none",
      },
    },
    formFieldInputShowPasswordButton: {
      color: "#a8a29e",
      "&:hover": { color: "#c2410c" },
    },

    // ── Primary CTA button ──────────────────────────────
    formButtonPrimary: {
      backgroundColor: "#c2410c",
      borderRadius: "0.625rem",
      fontSize: "0.9375rem",
      fontWeight: "600",
      padding: "0.75rem 1.5rem",
      letterSpacing: "0.01em",
      boxShadow: "0 2px 8px rgba(194,65,12,0.28)",
      transition: "all 0.2s cubic-bezier(0.16,1,0.3,1)",
      "&:hover": {
        backgroundColor: "#9a3412",
        boxShadow: "0 4px 16px rgba(194,65,12,0.36)",
        transform: "translateY(-1px)",
      },
      "&:active": {
        transform: "translateY(0)",
      },
    },

    // ── Footer links ─────────────────────────────────────
    footerActionLink: {
      color: "#c2410c",
      fontWeight: "500",
      "&:hover": {
        color: "#9a3412",
        textDecoration: "underline",
      },
    },
    footerActionText: {
      color: "#78716c",
    },

    // ── "Secured by Clerk" footer ────────────────────────
    footer: {
      "& + div": { display: "none" }, // hide dev mode badge in prod
    },
    footerPages: {
      display: "none", // removes "Development mode" text in prod
    },

    // ── Internal links (forgot password etc) ────────────
    formFieldAction: {
      color: "#c2410c",
      fontWeight: "500",
      fontSize: "0.8125rem",
    },

    // ── OTP / verification input ─────────────────────────
    otpCodeFieldInput: {
      border: "1.5px solid #e7e5e4",
      borderRadius: "0.5rem",
      color: "#1c1917",
      fontSize: "1.25rem",
      fontWeight: "600",
      "&:focus": {
        borderColor: "#c2410c",
        boxShadow: "0 0 0 3px rgba(194,65,12,0.12)",
      },
    },

    // ── Alert / error messages ───────────────────────────
    formFieldErrorText: {
      color: "#dc2626",
      fontSize: "0.8125rem",
      fontWeight: "400",
    },
    alertText: {
      fontSize: "0.875rem",
    },

    // ── Avatar / profile ─────────────────────────────────
    avatarBox: {
      borderRadius: "99px",
      border: "2px solid #e7e5e4",
    },

    // ── User button (dropdown trigger) ───────────────────
    userButtonAvatarBox: {
      width: "34px",
      height: "34px",
    },
    userButtonPopoverCard: {
      border: "1px solid #e7e5e4",
      borderRadius: "0.875rem",
      boxShadow: "0 8px 32px -4px rgba(28,25,23,0.12)",
    },
    userButtonPopoverActionButton: {
      borderRadius: "0.5rem",
      fontSize: "0.875rem",
      "&:hover": {
        backgroundColor: "#fef3c7",
        color: "#92400e",
      },
    },
  },
};
