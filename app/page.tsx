import Script from 'next/script'

export default function Home() {
  return (
    <div className="container">
      <header>
        <nav>
          <div className="logo">Clarke McKinnon</div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-image-wrapper">
            <img 
              src="/assets/portrait.jpeg" 
              alt="Portrait" 
              className="hero-portrait"
            />
          </div>
          <img 
            src="/assets/92.svg" 
            alt="'92" 
            className="year-92"
          />
          <h1>Be transformed by the renewing of your mind</h1>
          {/* <p className="description">
            In persuit of a better web.
          </p> */}
          {/* <a href="#contact" className="cta-button">Get in Touch</a> */}
        </section>
      </main>

      <Script
        id="cal-com-embed"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
            Cal("init", "30min", {origin:"https://app.cal.com"});
            Cal.ns["30min"]("floatingButton", {"calLink":"clarkemckinnon/30min","config":{"layout":"month_view"},"buttonText":"Schedule Call","hideButtonIcon":true}); 
            Cal.ns["30min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
          `,
        }}
      />
    </div>
  )
}

