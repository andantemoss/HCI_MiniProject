# Chinese Help Tool

- 50.006 User Interface Design and Implementation Fall 2026, Kenneth Koh 1007782


## About this repository


> How might we help Singaporean Chinese recover language proficiency in being able to better compose replies to emails or messages written in Simplified Chinese?
> 
> This app provides an offline Chinese email local LLM assistant with dictionary support.


## Setup 


### 1. Download the files & ensure ollama is running

Getting started:

```
git clone <repository-url>
cd <repository-directory>
```

Next, ensure Ollama is setup and running at `http://localhost:11434`, or as specified in `config.js`. 


### 2. Create a custom derivative of the Gemma4:e4b model (Optional, but encouraged)

Create the custom model for this using the configuration defined in `Modelfile/ChineseModel`:

```
ollama create gemma4:e4b-custom -f Modelfile\ChineseModel_v2 
```
> it is possible to use just the `gemma4:e4b` or `gemma4:e2b` default model, however, the outputs may not be as intended (?) 
> 
> to use `gemma4:e4b` or `gemma4:e2b`, go to `config.js` and change `model` to `model: gemma4:e2b` for example


Now we can run this model with 
```
ollama run gemma4:e4b-custom --think=false
```

### 3. Start the web app

Now, startup the webapp with
```
npx http-server
```

This runs the http-server package which automatically loads `index.html`


Open the local URL shown in your terminal (`http://127.0.0.1:8080`) in your web browser


### File Directory Structure 

Output from `tree /F`:

```
│   config.js     (change the LLM config urls here)
│   index.html    (main web app)
│   README.md
│   style.css    
│       
├───prompts      (prompt templates for the LLM)
│       clarify.txt
│       interpret.txt
│       polish.txt
│       ..... 
│       
└───static
    │   cedictJSON.json (for offline dict support)
    │   marked.min.js   (for markdown rendering)
    │   katex.min.js
    │   auto-render.min.js 
    │   
    └───images
            screenshot.jpeg
```

### Copypaste examples

Examples of Chinese Texts which are used as inputs to the web app...

<br>

Example Incoming Message:
> 您好，经过我们技术团队分析，目前我们推荐CsI（Tl）晶体搭配SIPM，以及CeBr3搭配PMT或SIPM，其中CeBr3的性能初步预估是会比CsI的效果好。（这个测试场景下，因为LYSO 有 Lu-176 本底，LaBr₃ 有 La-138 等本底，对它的核素测量有影响，觉得CsI(Tl)配sipm更合适些。同时相比与LaBr₃ 的话，CeBr₃ 没有 La-138 带来的自身本底。可以搭配PMT或SIPM阵列，效果好于CsI晶体）

Example Message reply:

> 您好，我们决定买 CsI(Tl) crystal. The size should be 5mm × 5mm × 1mm.
> 
> 关于 crystal 的 specifications:
> 
> Polishing: 2 sides 需要 polish.
> Polishing quality: 希望是 high quality polishing.
> 数量: 我们想要买多少个晶体还需要确认。
> Connection: 我们 plan to connect the crystal at the end to SiPM, 不是 PMT.
> 请通知 我们 如果这些 specifications 是否能实现. 谢谢！




Example Email:


> 张经理：
> 
> 第三，为了确保学生不在地铁车厢里大声说笑、玩闹，影响别的搭客，贵公司可以跟校方合作，安排工作人员到学校举办讲座，让学生知道在搭乘地铁、巴士等公共交通工具时应该遵守纪律等，事重他人。这样不仅可以提高青少年的公民意识，也可以培养学生的公德心，成为懂得为他人着想的好公民。
> 
> 衷心感谢李经理百忙之中阅读此信，希望您能尽快采取行动，以制止这种不良现象的恶化，让搭客拥有一个舒适、良好的乘搭环境。
> 
> 谢谢！
> 
> 林淑文 启

Example Reply:

> Dear 张经理，
> 
> Thank you for your letter. I very agree with your suggestions.
> 
> 你说得很对。学生在 public transport 上面 should be more discipline 和 respect 别人。这个是很 important 的。
> 
> 我觉得你的 idea 很好 — 学校 and 交通公司一起做讲座 is really good way 来教学生 about civic responsibility. 我们年轻人需要 learn 这些 values。
> 
> 我会 support 这个 initiative。希望学校可以 organize 这个讲座 as soon as possible。
> 
> Thank you again for care about this problem。希望我们可以 together 让 environment 变得更好。
> 
> Best regards,



### Model failures example:

Asking it to write this politely in "Professional & Formal Tone"

> 老师您好，
> 
> 我这个时间表太紧了，功课有点做不完。请问可以给我多一点时间吗？谢谢老师！
> 
> 祝好，
> [你的名字]

and our model gives:

> 老师您好，
> 
> 我目前的时间安排非常紧张，导致我有些功课做不完。请问是否可以给我一些额外的时间？谢> 谢老师的理解与帮助！
> 
> 祝好， [你的名字]


instead, for the same input to Google's Gemini we get:

> 尊敬的[教授姓氏]老师：
> 
> 您好！
> 
> 我是[您的姓名]，目前选修了您的[课程名称]。
> 
> 冒昧打扰您。关于接下来的[作业/考试/项目名称]，由于近期面临多项任务交织，日程安排略显紧凑，为了能以最高质量完成并展现出对课程内容的充分理解，我想向您咨询是否有可能获得少许延期？
> 
> 非常感谢您的理解与宝贵时间。如果您方便的话，我也很乐意在您的办公时间（Office Hours）前去拜访探讨。
> 
> 祝您工作顺利！
> 
> 学生：[您的姓名]
> 学号：[您的学号]
> 课程名称与班级：[课程名称]


### Attribution and Acknowledgement
- Offline Chinese Dictionary - https://github.com/rawmarshmellows/chinese-pinyin-JSON
- Markdown parser - https://github.com/markedjs/marked
- Katex parser (if LLM outputs characters in Katex) - https://katex.org/