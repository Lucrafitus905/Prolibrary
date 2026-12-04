const data = {
    visual_studio: {
        pageID: `visual-studio`,
        title: `Visual Studio`,
        img: `images/visual-studio-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    visual_studio_code: {
        pageID: `visual-studio-code`,
        title: `Visual Studio Code`,
        img: `images/visual-studio-code-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    godot_engine: {
        pageID: `godot-engine`,
        title: `Godot Engine`,
        img: `images/godot-engine-icon.png`,
        content: {
            entry0: {
                title: `Nodes`,
                content: `
                - Instâncias de classes pré-feitas da engine com comportamentos pré-definidos para auxiliar na criação;<br>
                - Podem desempenhar todo tipo de função;<br>
                - Podem ser organizados na árvores de nodes da <a href="#cenas">cena</a> para definir hierarquia e desempenharem funções mais complexas;<br>
                - É possível criar novos do zero ou com base em nodes já existentes por meio das <a href="#classes">classes</a>.
                `
            },
            entry1: {
                title: `Cenas`,
                content: `
                - Árvores de nodes ou nodes únicos salvos em forma de arquivo;<br>
                - Podem ser reutilizadas quantas vezes necessário em outras cenas, utilizando o botão de link acima da árvore de nodes da cena;<br>
                - São capazes de representar objetos complexos dentro do jogo, e podem fazer parte de outros objetos (ex: jogador, inimigos, mapas, coletáveis, etc).
                `
            },
            entry2: {
                title: `Funções`,
                content: 
                `
                - São pedaços de código reutilizáveis que podem ser chamados pelo nome que foram definidos.<br>
                - Declaradas por:<br>
<pre><code>func nome(args):
    pass            #Onde o conteúdo da função fica (pass pula a execução, é necessário para uma função vazia não dar erro)

nome(args)          #Chamando a função, executando o seu código. Pode ser chamada quantas vezes o necessário
</code></pre>
                `
            },
            entry3: {
                title: `Classes`,
                content: 
                `
                - Definem e estruturam o comportamento de objetos, podendo conter inúmeras <a href="#funções">funções</a>, chamadas métodos e variáveis, chamadas atributos;<br>
                - Todo script que extende um node, que é uma instância de classe, por padrão, é uma classe filha da mesma;<br>
                - A partir da classe, podem se criar objetos próprios (instâncias) que podem ser passados como valor e tipo de variáveis e serem adicionados na árvore de nodes como nodes;<br>
                - Podem ser classes filhas de outras classes, permitindo herdar todas as funções, variáveis e propriedades da classe pai;<br>
                - São declaradas do seguinte modo:<br>
<pre><code>extends NomeDaClasseOuNode       #se desejar declarar uma classe pai
class_name NomeDaClasse          #como a classe/seu node será chamado

var x:int = 0                    #exemplo de variável/atributo

func NomeDaFuncao(args):         #Exemplo de função/método da classe
    pass
</code></pre>
                `
            }
        }
    },
    gdevelop_5: {
        pageID: `gdevelop-5`,
        title: `GDevelop 5`,
        img: `images/gdevelop-5-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    html_5: {
        pageID: `html-5`,
        title: `HTML 5`,
        img: `images/html-5-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    css: {
        pageID: `css`,
        title: `CSS`,
        img: `images/css-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    javascript: {
        pageID: `javascript`,
        title: `Javascript`,
        img: `images/javascript-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    python: {
        pageID: `python`,
        title: `Python`,
        img: `images/python-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    c_sharp: {
        pageID: `c-sharp`,
        title: `C#`,
        img: `images/c-sharp-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    git_e_github: {
        pageID: `git-e-github`,
        title: `Git e Github`,
        img: `images/github-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    batch: {
        pageID: `batch`,
        title: `Batch`,
        img: `images/batch-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    linux: {
        pageID: `linux`,
        title: `Linux`,
        img: `images/linux-icon.png`,
        content: {
            entry0: {
                title: `Placeholder`,
                content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    }
};