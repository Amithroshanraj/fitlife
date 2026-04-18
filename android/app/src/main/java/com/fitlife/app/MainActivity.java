package com.fitlife.app;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onStart() {
        super.onStart();
        // This script injects CSS to ensure text is visible in dark mode.
        String script = "var style = document.createElement('style');" +
                        "style.id = 'dark-mode-text-fix';" +
                        "if (!document.getElementById(style.id)) {" +
                        "  style.innerHTML = '@media (prefers-color-scheme: dark) { body, div, p, span, h1, h2, h3, h4, h5, h6, a, label, .label { color: #FFF !important; } }';" +
                        "  document.head.appendChild(style);" +
                        "}";
        getBridge().getWebView().evaluateJavascript(script, null);
    }
}
