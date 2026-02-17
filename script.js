
document.addEventListener("DOMContentLoaded", function () {
    const grid = document.querySelector(".image-grid");
    const gallery = document.getElementById("gallery");
    const mikaPage = document.getElementById("mika-page");
    const projectsPage = document.getElementById("projects-page");

    function setActivePage(activePage) {
        gallery.style.display = "none";
        mikaPage.style.display = "none";
        projectsPage.style.display = "none";

        if (activePage === "gallery") {
            gallery.style.display = "block";
        } else if (activePage === "mika") {
            mikaPage.style.display = "flex";
        } else if (activePage === "projects") {
            projectsPage.style.display = "flex";
        }
    }

    // 🔥 Läser hash direkt vid laddning
    const hash = window.location.hash;
    if (hash === "#mika-page") {
        setActivePage("mika");
    } else if (hash === "#projects-page") {
        setActivePage("projects");
    } else {
        setActivePage("gallery");
    }


    const imageUrls = [
        "https://i.postimg.cc/7PtfLSkx/13.jpg",
        "https://i.postimg.cc/N0Pj0w3d/49.jpg",
        "https://i.postimg.cc/1t53m37n/15.jpg",
        "https://i.postimg.cc/76FPgnY7/50.png",
        "https://i.postimg.cc/NGKrmdby/32.jpg",
        "https://i.postimg.cc/HkXx3K7x/16.jpg",
        "https://i.postimg.cc/MG3SjL16/74.png",
        "https://i.postimg.cc/Bbz6wfg8/12.jpg",
        "https://i.postimg.cc/m20kYRkJ/14.png",
        "https://i.postimg.cc/FKfQDk6x/71.jpg",
        "https://i.postimg.cc/L6Z667DT/22.jpg",
        "https://i.postimg.cc/y63kkkYc/41.png",
        "https://i.postimg.cc/R0T0xHdx/18.png",
        "https://i.postimg.cc/DzhzNgqc/17.jpg",
        "https://i.postimg.cc/D000gwqk/10.jpg",
        "https://i.postimg.cc/Gmw3BQS1/24.jpg",
        "https://i.postimg.cc/d3gsjmsr/20.jpg",
        "https://i.postimg.cc/1zMyjZR9/25.jpg",
        "https://i.postimg.cc/rpZktH5k/75.jpg",
        "https://i.postimg.cc/tR8n5FmB/30-SELL.jpg",
        "https://i.postimg.cc/FRBNhgJ8/26.jpg",
        "https://i.postimg.cc/HLTpzLgZ/28.jpg",
        "https://i.postimg.cc/Qd39LhD5/33.jpg",
        "https://i.postimg.cc/RCgnnjcx/2.jpg",

        "https://i.postimg.cc/mZng4RYk/21.jpg",
        "https://i.postimg.cc/0ykkdQxt/57-SELL.png",
        "https://i.postimg.cc/0rgvwknC/31.jpg",
        "https://i.postimg.cc/VvZrQCYk/1.jpg",
        "https://i.postimg.cc/c4jgFw9D/3.jpg",
        "https://i.postimg.cc/pXDrJ4jd/43.jpg",
        "https://i.postimg.cc/zXm3W8VM/39.png",
        "https://i.postimg.cc/fTZDDL3w/69.gif",
        "https://i.postimg.cc/sg4BsqfL/35.jpg",
        "https://i.postimg.cc/nLSJQWqx/76.jpg",
        "https://i.postimg.cc/rmmq6Yz5/29.jpg",
        "https://i.postimg.cc/02d5wmgM/59-SELL.png",
        "https://i.postimg.cc/506j5t5c/38.jpg",
        "https://i.postimg.cc/cL0H9h7B/44.jpg",
        "https://i.postimg.cc/fTkS7BKt/4.jpg",
        "https://i.postimg.cc/BvdfyQ9f/73.jpg",
        "https://i.postimg.cc/Ls4JXDn8/37.png",
        "https://i.postimg.cc/DysJYm9n/34.jpg",


       "https://i.postimg.cc/8cfDcJR5/27.png","https://i.postimg.cc/Jnv0pWKs/40.png",


        "https://i.postimg.cc/brnJMFF3/42.jpg",
        "https://i.postimg.cc/GmKpZDqw/45.jpg",
        "https://i.postimg.cc/mgpsYymD/65.png",
        "https://i.postimg.cc/FKKKmKBf/48.jpg",
        "https://i.postimg.cc/d1ktkxvw/51.jpg",
        "https://i.postimg.cc/432gh0pX/77.jpg",
        "https://i.postimg.cc/j2T0xgS8/70.gif",
        "https://i.postimg.cc/jqfSRmZh/52.png",
        "https://i.postimg.cc/fRRsSrjp/67.png",
        "https://i.postimg.cc/QdTBwCvj/5.jpg",
        "https://i.postimg.cc/Xvhnbk5h/60.png",
        "https://i.postimg.cc/9QLWxhQc/61.png",
        "https://i.postimg.cc/zvTzpHVQ/55.png",
        "https://i.postimg.cc/jj3bJ1yj/78.jpg",
        "https://i.postimg.cc/rsGT56HX/64.jpg",
        "https://i.postimg.cc/zvY5LD0F/63.png",
        "https://i.postimg.cc/DzQSfD2D/9.jpg",
        "https://i.postimg.cc/hPqPvsYR/56-SELL.png",
        "https://i.postimg.cc/28wm6Dvn/68.png",
        "https://i.postimg.cc/fbkMprVm/58.png",
        "https://i.postimg.cc/sXhsDG92/62.png",

    ];

    function loadImages() {
        const CHUNK_SIZE = 12;
        const fragment = document.createDocumentFragment();
        let currentIndex = 0;

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px 0px',
            threshold: 0.1
        });

        function loadNextChunk() {
            const chunk = imageUrls.slice(currentIndex, currentIndex + CHUNK_SIZE);
            chunk.forEach(src => {
                const wrapper = document.createElement("div");
                wrapper.classList.add("image-wrapper");

                const img = document.createElement("img");
                img.loading = "lazy";
                img.decoding = "async";
                img.fetchPriority = "low";
                img.width = 800;
                img.height = 600;
                img.dataset.src = src;
                img.sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px";
                img.setAttribute('importance', 'low');
                img.onerror = () => console.warn(`Failed to load image: ${src}`);
                observer.observe(img);
                wrapper.appendChild(img);
                fragment.appendChild(wrapper);
            });

            grid.appendChild(fragment);
            currentIndex += CHUNK_SIZE;

            if (currentIndex < imageUrls.length) {
                setTimeout(loadNextChunk, 100);
            }
        }

        grid.innerHTML = "";
        loadNextChunk();
    }

    function setActivePage(activePage) {
        gallery.style.display = "none";
        mikaPage.classList.remove("active");
        projectsPage.classList.remove("active");
        window.scrollTo({ top: 0, behavior: "instant" });

        document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active-link"));

        if (activePage === "gallery") {
            gallery.style.display = "block";
            document.getElementById("archive-link").classList.add("active-link");
        } else if (activePage === "mika") {
            mikaPage.classList.add("active");
            document.getElementById("mika-link").classList.add("active-link");
        } else if (activePage === "projects") {
            projectsPage.classList.add("active");
            document.getElementById("projects-link").classList.add("active-link");
        }
    }

    document.querySelector('.menu').addEventListener('click', function(event) {
        const link = event.target.closest('.nav-link');
        if (!link) return;

        event.preventDefault();
        if (link.id === 'archive-link') setActivePage('gallery');
        else if (link.id === 'mika-link') setActivePage('mika');
        else if (link.id === 'projects-link') setActivePage('projects');
    });

    loadImages();
});
