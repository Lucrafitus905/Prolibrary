const navTag = document.getElementById("main-nav");
let navTagContent = ``;

const mainTag = document.getElementById("main-content");
let mainTagContent = ``;

const contentList = Object.values(data);

contentList.forEach((content, index) => {
    const contentDetails = Object.values(content.content);
    // navTag.content += `
    // <a href="#${content.pageID.toLowerCase()}">${content.title}</a></span>
    // `;
    navTagContent += `
    <div class="dropdown">
    <a href="#${content.pageID.toLowerCase()}" id="content-btn">${content.title}</a>
    <div class="dropdown-options">
    <a href="#${content.pageID.toLowerCase()}" id="content-btn">Ir até ${content.title}</a>
    <a href="content.html?content=${content.pageID.toLowerCase()}" id="content-btn">Documentação</a>`
    
    contentDetails.forEach((insideContent, index) => {
        navTagContent += `
        <a href="content.html?content=${content.pageID}#${insideContent.title.toLowerCase().replaceAll(' ', '-')}">${insideContent.title}</a>
        `
    });

    navTagContent += `
    </div>
    </div>
    <span>
    </span>
    `;

    mainTagContent += `
    <section id="${content.pageID.toLowerCase()}">
                <h2><a href="content.html?content=${content.pageID}">${content.title}</a></h2>
                <ul>
    `;
    contentDetails.forEach((insideContent, index) => {
        mainTagContent += `
        <li><a href="content.html?content=${content.pageID}#${insideContent.title.toLowerCase().replaceAll(' ', '-')}">${insideContent.title}</a></li>
        `
    });
    mainTagContent += `
        </ul>
            </section>
    `
});
mainTag.innerHTML = mainTagContent;
navTag.innerHTML = navTagContent;