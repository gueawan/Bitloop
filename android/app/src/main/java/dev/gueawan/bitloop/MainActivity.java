package dev.gueawan.bitloop;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final int DEFAULT_STUDIO_BG = Color.parseColor("#181214");

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Match native window backdrop to Bitloop's studio canvas so inset padding blends cleanly
        View decorView = getWindow().getDecorView();
        decorView.setBackgroundColor(DEFAULT_STUDIO_BG);

        // Enforce strict safe-area padding for system bars (status bar + 3-button/gesture nav),
        // display cutouts (notches/camera holes), and IME keyboard on Android 14/15/16 edge-to-edge.
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            contentView.setBackgroundColor(DEFAULT_STUDIO_BG);
            ViewCompat.setOnApplyWindowInsetsListener(contentView, (view, windowInsets) -> {
                Insets insets = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars()
                        | WindowInsetsCompat.Type.displayCutout()
                        | WindowInsetsCompat.Type.ime()
                );
                view.setPadding(insets.left, insets.top, insets.right, insets.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(contentView);
        }

        // Allow static .mp3 voice clips and SFX to play cleanly after step transitions in Android WebView
        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
        }
    }
}
