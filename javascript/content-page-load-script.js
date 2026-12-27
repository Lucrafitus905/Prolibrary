//Carregamento dinâmico de página

const paramUrl = new URLSearchParams(window.location.search);
let getContent = []
if (paramUrl.get("content")){
    getContent = paramUrl.get("content").split("/");
} else {
    getContent.push('nullpageerror905')
}

const pageHeader = document.getElementById("header")

const contentSpace = document.getElementById("content");

async function loadPage() {
    const answer = await fetch("javascript/data.json")
    if (!answer.ok) throw new Error(`HTTP ${answer.status}`)

    const data = await answer.json()
    console.log(getContent)
    
    let topic = ''
    let subTopic = ''
    let subTopics = []
    for (const [topicTitle, topicInnerData] of Object.entries(data)) {
        if (topicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "") === getContent[0]) {
            topic = topicTitle
            for (const [subTopicTitle] of Object.entries(topicInnerData.Entries)) {
                subTopics.push(subTopicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
                if (getContent.length > 1 && subTopicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "") === getContent[1]) {
                    subTopic = subTopicTitle
                }
            }
        }
    }
    console.log(topic)
    console.log(subTopic)
    console.log(subTopics)

    let headerContent = ``;

    if (topic && !getContent[1] && getContent[0] !== 'nullpageerror905') {
        console.log(data[topic].Contents)

        const headerImg = data[topic].Img
        const pageContents = Object.entries(data[topic].Contents)

        headerContent += `<div>`;
        if (headerImg) {
            headerContent += `<img src="${headerImg}" alt="${topic + ' Logo'}"></img>`;
        } else {
            headerContent += `<img src="images/placeholder.png" alt="placeholder image"></img>`;
        };
        headerContent += `
                <h1>${topic}</h1>
            </div>
            <a href="index.html">Voltar</a>
        `

        let htmlContent = ``;

        htmlContent += `<nav>`;

        pageContents.forEach((content, index) => {
            htmlContent += `
                <a href="#${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${content[0]}</a><span></span>
                `
        });
        htmlContent += `
        </nav>
        <main>
            <div>
        `;
        pageContents.forEach((content, index) => {
            htmlContent += `
                <section>
                    <h2 id="${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${content[0]}</h2>
                    <article>
                        ${content[1]}
                    </article>  
                </section>
                `
        });
        htmlContent += `
        </div>
            </main>
        `;
        contentSpace.innerHTML = htmlContent;
        pageHeader.innerHTML = headerContent;
    } else if (topic && subTopics.includes(getContent[1]) && getContent[0] !== 'nullpageerror905') {
        console.log(data[topic].Entries[subTopic].Contents)

        console.log(data[topic].Entries[subTopic])

        subTopicData = data[topic].Entries[subTopic]
        pageContents = Object.entries(subTopicData.Contents)

        const headerImg = subTopicData.Img

        headerContent += `<div>`;
        if (headerImg) {
            headerContent += `<img src="${headerImg}" alt="${subTopic + ' Logo'}"></img>`;
        } else {
            headerContent += `<img src="images/placeholder.png" alt="placeholder image"></img>`;
        };
        headerContent += `
                <h1>${subTopic}</h1>
            </div>
            <a href="index.html">Voltar</a>
        `;
        pageHeader.innerHTML = headerContent;

        let htmlContent = ``;

        htmlContent += `<nav>`;

        pageContents.forEach((content, index) => {
            htmlContent += `
                <a href="#${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${content[0]}</a><span></span>
                `
        });
        htmlContent += `
        </nav>
        <main>
            <div>
        `;
        pageContents.forEach((content, index) => {
            htmlContent += `
                <section>
                    <h2 id="${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${content[0]}</h2>
                    <article>
                        ${content[1]}
                    </article>  
                </section>
                `
        });
        htmlContent += `
        </div>
            </main>
        `;
        contentSpace.innerHTML = htmlContent;
        pageHeader.innerHTML = headerContent;
        
        if (window.location.hash) {
            const target = document.querySelector(window.location.hash);
            if (target) {
                target.scrollIntoView()
            }
        }
    } else if (getContent[0] === 'nullpageerror905') {
        pageHeader.innerHTML = `
        <h1>Apenas um Wainu aqui.</h1>
        <a href="index.html">Voltar</a>
        `
        contentSpace.innerHTML = `
        <main>
            <div>
                <section>
                    <h2>Erro 204! Não há página.</h2>
                    <article>
                        Parece que você deve procurar um começo.
                    </article>
                    <img src="images/placeholder.png" alt="placeholder" style="display: block; margin: 0.5rem auto; width: 28vw"></img>
                </section>
            </div>
        </main>
        `
    } else {
        pageHeader.innerHTML = `
        <h1>Página não encontrada!</h1>
        <a href="index.html">Voltar</a>
        `
        contentSpace.innerHTML = `
        <main>
            <div>
                <section>
                    <h2>Erro 404! Página não encontrada.</h2>
                    <article>
                        Parece que você encontrou um final.
                    </article>
                    <img src="images/placeholder.png" alt="placeholder" style="display: block; margin: 0.5rem auto; width: 28vw"></img>
                </section>
            </div>
        </main>
        `
    }
    const loadedSignal = new CustomEvent('dataLoaded', {detail: "Main page data as been loaded!"})
    document.dispatchEvent(loadedSignal)
}

loadPage()