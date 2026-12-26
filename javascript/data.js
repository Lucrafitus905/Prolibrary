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
                content: `Lorem ipsum dolor sit ame t, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
            }
        }
    },
    markdown: {
        pageID: `markdown`,
        title: `Markdown`,
        img: `images/markdown-icon.png`,
        content: {
            entry0: {
                title: `O que é Markdown?`,
                content: `É Uma linguagem de marcação leve que formata texto de forma simples utilizando símbolos. Pode ser facilmente lida como texto ou convertida em PDF ou <a href="content.html?content=html-5">HTML</a>. Formato frequentemente usado para documentações, notas, arquivos README e IA.`
            },
            entry1: {
                title: `Markdown formatado no VSCode`,    
                content: `Para ver markdown formatado no <a href="content.html?content=visual-studio-code">Visual Studio Code</a>, basta utilizar o atalho CTRL + SHIFT + V enquanto no arquivo.`
            },
            entry2: {
                title: `Títulos`,
                content: `
                Usar o #:<br>

<pre><code># Título H1

## Título H2

### Título H3

#### Título H4

##### Título H5
</code></pre>
                `
            },
            entry3: {
                title: `Itálico, Negrito e Riscado`,
                content: `
                Itálico e Negrito utilizam o * e o Riscado ~~:<br>
<pre><code>*Itálico*

**Negríto**

***Ambos***

~~Texto Riscado~~
</code></pre>
                `
            },
            entry4: {
                title: `Comentários`,
                content: `Para fazer um comentário no arquivo Markdown, basta utilizar &lt;!-- ---&gt; (Mesma sintáxe do HTML):<br>
<pre><code>&lt;!-- Comentário ---&gt;</code></pre>`
            },
            entry5: {
                title: `Listas`,
                content: `
                Para listas não numeradas, *, - ou + :<br>
<pre><code>* Elemento

- Elemento

+ Elemento</code></pre>

Para listas numeradas, utilizar n. :
<pre><code>1. Elemento 1

2. Elemento 2
</code></pre>
                `
            },
            entry6: {
                title: `Tabelas`,
                content: `Para criar tabelas, separam-se as colunas utilizando o | e a posição delas é definida por :--- (esquerda), :---: (centro) e ---: (direita):<br>
<pre><code>| Tópico 1 |
|  :---:   |
| Contéudo |
| Contéudo |

| Tópico 1 | Tópico 2 |
|   :---   |   ---:   |
| Contéudo | Contéudo |
| Contéudo | Contéudo |

| Tópico 1 | Tópico 2 | Tópico 3 |
|   :---   |  :---:   |   ---:   |
| Contéudo | Contéudo | Contéudo |
| Contéudo | Contéudo | Contéudo |

| Tópico 1 | Tópico 2 | Tópico 3 | Tópico 4 |
|   :---   |  :---:   |  :---:   |   ---:   |
| Contéudo | Contéudo | Contéudo | Contéudo |
| Contéudo | Contéudo | Contéudo | Contéudo |
</code></pre>
                `
            },
            entry7: {
                title: `Checkboxes`,
                content: `
                Para criar um Checkbox, basta digitar um - [] ou - [x] (para caixa preenchida) antes do texto:<br>
<pre><code>- [] Caixa desmarcada

- [x] Caixa marcada
</code></pre>
                `
            },
            entry8: {
                title: `Linhas Divisórias`,
                content: `
                Utilize --- ou ***:
<pre><code>Conteúdo
---
Mais conteúdo
***
Ainda mais conteúdo
</code></pre>`
            },
            entry9: {
                title: `Notas de Rodapé`,
                content: `
                Para criar e conectar Notas de Rodapé, colocar na frente do texto "[^nome_da_nota]" e depois, de preferência, no final do conteúdo um "[^nome_da_nota]: nota" para cada nota feita:
<pre><code>Uma classe[^classe] é um molde de um objeto[^objeto]: Um pré-fabricado.

[^classe]: molde de objeto
[^objeto]: representa uma entidade real
</code></pre>
`
            },
            entry10: {
                title: `Tags`,
                content: `
                Em certos visualizadores mais modernos de Markdown, incluindo extensões do VSCode como o "Markdown Preview Enhancer", colocar #palavra (O # seguido de uma palavra, sem espaços, ao contrário de um título) gerará uma Tag, que quando clicada apontará para a mesma Tag em todos os outros arquivos do projeto:
<pre><code>#Ideia1
#Conceito1
#Ideia2
#Conceito2
</code></pre>
`
            },
            entry11: {
                title: `Citações`,
                content: `
                Em Markdown, é possível criar diversos tipos de citações para dar destaque a certas informações. Seus tipos e maneiras de se criar são:
<pre><code>> Citação comum
> Ao colocar um ">" em baixo do outro, a citação é continuada. Já se ouver um espaço entre os ">" como no exemplo atual, elas se tornam citaçãoe separadas.

> [!NOTE]
> Isso é uma nota.

> [!TIP]
> Isso é uma dica!

> [!IMPORTANT]
> Informação importante!

> [!WARNING]
> Aviso de perigo.

> [!CAUTION]
> Aviso de cuidado.
</code></pre>
`
            },
            entry12: {
                title: `Links`,
                content: `
                Para fazer um link, basta fazer a estrutura [texto](link):
<pre><code>[Selcouth](https://github.com/Lucrafitus905/Prolibrary)

[Calculadora de Notas](https://github.com/Lucrafitus905/Calculadora-de-Notas)
</code></pre>        
`
            },
            entry13: {
                title: `Imagens`,
                content: `
                Para inserir imagens basta usar ![alt](url):
<pre><code>![pixel art de cachorro rindo](images/placeholder.png)
</code></pre>                
`
            },
            entry14: {
                title: `Código`,
                content: `Para colocar um pedaço de código, deve-se usar \`\`\` \`\`\` (três crases):
<pre><code>\`\`\`
&lt;!-- Código em Python ---&gt;

num1 = 3
num2 = 5

soma = num1 + num2

print(soma)
\`\`\`
</code></pre>             
`
            },
            entry15: {
                title: `Uso de HTML no Markdown`,
                content: `
                É possível inserir HTML no Markdown por simplesmente colocá-lo no meio do arquivo. Exemplo de uso do HTML para inserir uma imagem com style:
<pre><code>## Imagem legal:
&lt;img alt="pixel art de cachorro rindo" src="images/placeholder.png" style="width: 100px">

Veja!
</code></pre>             
`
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