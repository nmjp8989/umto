package org.umto.rasgollachase;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import java.io.IOException;
import java.io.ByteArrayInputStream;
import java.net.URLConnection;

public class Game extends Activity {
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        WebView game = new WebView(this);
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setMediaPlaybackRequiresUserGesture(false);
        game.getSettings().setDomStorageEnabled(true);
        game.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (!"appassets.androidplatform.net".equals(request.getUrl().getHost())) return null;
                String path = request.getUrl().getPath().substring(1);
                String type = path.endsWith(".js") ? "application/javascript" : URLConnection.guessContentTypeFromName(path);
                try {
                    return new WebResourceResponse(type, null, getAssets().open(path));
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
                }
            }
        });
        setContentView(game);
        game.loadUrl("https://appassets.androidplatform.net/little%20panth/rasgolla-chase/index.html");
    }
}
