//Carregamento dinâmico de página

const paramUrl = new URLSearchParams(window.location.search);
const getContent = paramUrl.get("content").split("/");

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
        if (topicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp') === getContent[0]) {
            topic = topicTitle
            for (const [subTopicTitle] of Object.entries(topicInnerData.Entries)) {
                subTopics.push(subTopicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp'))
                if (getContent.length > 1 && subTopicTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp') === getContent[1]) {
                    subTopic = subTopicTitle
                }
            }
        }
    }
    console.log(topic)
    console.log(subTopic)
    console.log(subTopics)

    let headerContent = ``;

    if (topic && !getContent[1]) {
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
                <a href="#${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${content[0]}</a><span></span>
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
                    <h2 id="${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${content[0]}</h2>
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
    } else if (topic && subTopics.includes(getContent[1])) {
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
                <a href="#${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${content[0]}</a><span></span>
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
                    <h2 id="${content[0].toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${content[0]}</h2>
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
}

loadPage()

// const pageContent = data[getContent];

// if (pageContent) {
//     document.title = 'Prolibrary - ' + pageContent.title;

//     let headerContent = ``;

//     headerContent += `<div>`;
//     if (pageContent.img) {
//         headerContent += `<img src="${pageContent.img}" alt="${pageContent.title + ' Logo'}"></img>`;
//     } else {
//         headerContent += `<img src="images/placeholder.png" alt="placeholder image"></img>`;
//     };
//     headerContent += `
//             <h1>${pageContent.title}</h1>
//         </div>
//         <a href="index.html">Voltar</a>
//     `;
//     pageHeader.innerHTML = headerContent;

//     const itemsContent = Object.values(pageContent.content);

//     let htmlContent = ``;

//     htmlContent += `<nav>`;

//     itemsContent.forEach((content, index) => {
//         htmlContent += `
//             <a href="#${content.title.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${content.title}</a><span></span>
//             `
//     });
//     htmlContent += `
//     </nav>
//     <main>
//         <div>
//     `;
//     itemsContent.forEach((content, index) => {
//         htmlContent += `
//             <section>
//                 <h2 id="${itemsContent[index].title.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp')}">${itemsContent[index].title}</h2>
//                 <article>
//                     ${itemsContent[index].content}
//                 </article>  
//             </section>
//             `
//     });
//     htmlContent += `
//     </div>
//         </main>
//     `;
//     contentSpace.innerHTML = htmlContent;
// } else {
//     pageHeader.innerHTML = `
//     <h1>Página não encontrada!</h1>
//     <a href="index.html">Voltar</a>
//     `;
//     contentSpace.innerHTML = `
//     <main>
//         <div>
//             <section>
//                 <h2>Erro 404! Página não encontrada.</h2>
//                 <article>
//                     Parece que você encontrou um final.
//                 </article>
//                 <img src="images/placeholder.png" alt="placeholder" style="display: block; margin: 0.5rem auto; width: 28vw"></img>
//             </section>
//         </div>
//     </main>
//     `;
// };