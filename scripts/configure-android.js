const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  console.log('android folder not generated yet — run `npx cap add android` first.');
  process.exit(0);
}

let xml = fs.readFileSync(manifestPath, 'utf8');

const perms = [
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];

perms.forEach(p => {
  if (!xml.includes(p)) {
    xml = xml.replace('</manifest>', `    <uses-permission android:name="${p}" />\n</manifest>`);
  }
});

// Add Android 11+ <queries> so UPI apps (GPay/PhonePe/Paytm), WhatsApp, Maps & Dialer open seamlessly!
if (!xml.includes('<queries>')) {
  const queriesBlock = `    <queries>
        <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="upi" /></intent>
        <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="https" /></intent>
        <intent><action android:name="android.intent.action.DIAL" /></intent>
        <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="geo" /></intent>
    </queries>\n`;
  xml = xml.replace('</manifest>', queriesBlock + '</manifest>');
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('✅ Patched AndroidManifest.xml with GPS, Mic & UPI/WhatsApp intents!');

// Copy our custom 512px / 192px app icon into Android mipmap launcher folders!
const iconSrc = path.join(__dirname, '..', 'www', 'icon-512.png');
const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');
if (fs.existsSync(iconSrc) && fs.existsSync(resDir)) {
  ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'].forEach(d => {
    const dir = path.join(resDir, d);
    if (fs.existsSync(dir)) {
      ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png'].forEach(fn => {
        try { fs.copyFileSync(iconSrc, path.join(dir, fn)); } catch (e) {}
      });
    }
  });
  console.log('✅ Applied custom SLST 2025 App Icon to Android mipmap folders!');
}

// Patch MainActivity.java so WebView auto-grants GPS & Microphone permissions when user allows them!
const javaRoot = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'java', 'com', 'slst2025', 'wbsscportal', 'MainActivity.java');
if (fs.existsSync(javaRoot)) {
  const customMain = `package com.slst2025.wbsscportal;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.GeolocationPermissions;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Override
    public void onStart() {
        super.onStart();
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView wv = this.bridge.getWebView();
            wv.getSettings().setGeolocationEnabled(true);
            wv.getSettings().setMediaPlaybackRequiresUserGesture(false);
            wv.setWebChromeClient(new WebChromeClient() {
                @Override
                public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                    callback.invoke(origin, true, false);
                }
                @Override
                public void onPermissionRequest(final PermissionRequest request) {
                    runOnUiThread(() -> request.grant(request.getResources()));
                }
            });
            final WebViewClient orig = wv.getWebViewClient();
            wv.setWebViewClient(new WebViewClient() {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                    String url = req.getUrl().toString();
                    if (url.startsWith("upi:") || url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("whatsapp:")
                        || url.contains("wa.me") || url.contains("maps.google.com") || url.contains("calendar.google.com")
                        || url.contains("westbengalssc.com") || url.contains("udiseplus.gov.in") || url.contains("banglarshiksha.gov.in")) {
                        try {
                            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                            return true;
                        } catch (Exception ignored) {}
                    }
                    return orig != null && orig.shouldOverrideUrlLoading(view, req);
                }
            });
        }
    }
}
`;
  fs.writeFileSync(javaRoot, customMain, 'utf8');
  console.log('✅ Patched MainActivity.java for Native UPI, WhatsApp, Maps, GPS & Mic support!');
}
