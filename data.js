window.QUESTION_BANK = [
  {
    "type": "choice",
    "num": 1,
    "stem": "（ ）技术不属于 Jakarta EE 10 的 Web 应用。",
    "options": [
      {
        "key": "A",
        "text": "JSP"
      },
      {
        "key": "B",
        "text": "JSON-B"
      },
      {
        "key": "C",
        "text": "Web 服务"
      },
      {
        "key": "D",
        "text": "JSF"
      }
    ],
    "id": "c-1-0",
    "answer": "B",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 14,
      "recordedAnswer": "B",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 1,
      "answer": "B"
    },
    "explanation": "按老师题库记忆：本题选 B，把 JSON-B 与题目所列的 Web 技术分组区分开。JSON-B 本身仍是 Jakarta EE 的规范。",
    "wrongExplanation": "不要把“不属于本题分组”记成“不属于 Jakarta EE”；本题固定记 B。"
  },
  {
    "type": "choice",
    "num": 2,
    "stem": "Jakarta EE 10 的 Web 应用，应该部署在（ ）服务器上。",
    "options": [
      {
        "key": "A",
        "text": "Tomcat 10"
      },
      {
        "key": "B",
        "text": "Tomcat 10.1"
      },
      {
        "key": "C",
        "text": "Tomcat 11"
      },
      {
        "key": "D",
        "text": "Tomcat 9"
      }
    ],
    "id": "c-2-1",
    "answer": "B",
    "explanation": "版本配对记一组：Jakarta EE 10 → Servlet 6.0 → Tomcat 10.1。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 15,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 2,
      "answer": "B"
    },
    "wrongExplanation": "Tomcat 10.0 与 10.1 不是同一个规范版本，本题要带上“.1”。"
  },
  {
    "type": "choice",
    "num": 3,
    "stem": "下列关于 Tomcat 目录说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "bin 目录——包含启动/关闭脚本"
      },
      {
        "key": "B",
        "text": "conf 目录——包含不同的配置文件"
      },
      {
        "key": "C",
        "text": "lib 目录——包含 Tomcat 使用的 JAR 文件"
      },
      {
        "key": "D",
        "text": "webapps 目录——包含 Web 项目示例，当发布 Web 应用时，默认把 Web 文件夹放于此目录下"
      },
      {
        "key": "E",
        "text": "work 目录——包含 Web 项目示例，当发布 Web 应用时，默认把 Web 文件夹放于此目录下"
      }
    ],
    "id": "c-3-2",
    "answer": "E",
    "explanation": "webapps 放应用，work 放工作产物，例如 JSP 翻译、编译生成的文件。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 16,
      "recordedAnswer": "E",
      "previousAnswer": "E"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 3,
      "answer": "E"
    },
    "wrongExplanation": "题目问错误项：把 work 说成默认部署目录的 E 错了。"
  },
  {
    "type": "choice",
    "num": 4,
    "stem": "（多选题）下面的（ ）协议属于应用层协议。",
    "options": [
      {
        "key": "A",
        "text": "TCP"
      },
      {
        "key": "B",
        "text": "HTTP"
      },
      {
        "key": "C",
        "text": "SOAP"
      },
      {
        "key": "D",
        "text": "POP3"
      },
      {
        "key": "E",
        "text": "IP"
      }
    ],
    "id": "c-4-3",
    "answer": "B、C、D",
    "explanation": "应用层选 HTTP、SOAP、POP3；TCP 管传输，IP 管网络寻址。记 B、C、D。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 17,
      "recordedAnswer": "B、C、D",
      "previousAnswer": "B、C、D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 4,
      "answer": "B、C、D"
    },
    "wrongExplanation": "这是多选题：别漏 SOAP、POP3，也别把传输层 TCP、网络层 IP 混进来。"
  },
  {
    "type": "choice",
    "num": 5,
    "stem": "Servlet 处理客户端的表单数据提交请求，应该使用的接口和方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "HttpServlet doHead"
      },
      {
        "key": "B",
        "text": "HttpServlet doPost"
      },
      {
        "key": "C",
        "text": "ServletRequest doGet"
      },
      {
        "key": "D",
        "text": "ServletRequest doPost"
      }
    ],
    "id": "c-5-4",
    "answer": "B",
    "explanation": "按本题表单提交场景选 HttpServlet.doPost：Post 提交，doPost 处理。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 1,
      "recordedAnswer": "D",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 5,
      "answer": "B"
    },
    "wrongExplanation": "doGet、doPost 是 HttpServlet 的处理方法，不是 ServletRequest 的方法；表单也可使用 GET，不能脱离本题一概而论。"
  },
  {
    "type": "choice",
    "num": 6,
    "stem": "Servlet 的生命周期由一系列事件组成，把这些事件按照先后顺序排列，以下正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "加载类，实例化，请求处理，初始化，销毁"
      },
      {
        "key": "B",
        "text": "加载类，实例化，初始化，请求处理，销毁"
      },
      {
        "key": "C",
        "text": "实例化，加载类，初始化，请求处理，销毁"
      },
      {
        "key": "D",
        "text": "加载类，初始化，实例化，请求处理，销毁"
      }
    ],
    "id": "c-6-5",
    "answer": "B",
    "explanation": "生命周期顺口记：先加载，再创建，初始化，办请求，最后销毁。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 2,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 6,
      "answer": "B"
    },
    "wrongExplanation": "对象先实例化才能 init；完成初始化才进入请求处理。"
  },
  {
    "type": "choice",
    "num": 7,
    "stem": "假设在 helloapp 应用中有一个 HelloServlet 类，它位于 org.javathink 包下，那么这个类的 class 文件应该放在（ ）目录下。",
    "options": [
      {
        "key": "A",
        "text": "helloapp/HelloServlet.class"
      },
      {
        "key": "B",
        "text": "helloapp/WEB-INF/HelloServlet.class"
      },
      {
        "key": "C",
        "text": "helloapp/WEB-INF/classes/HelloServlet.class"
      },
      {
        "key": "D",
        "text": "helloapp/WEB-INF/classes/org/javathink/HelloServlet.class"
      }
    ],
    "id": "c-7-6",
    "answer": "D",
    "explanation": "class 文件按包名建目录：WEB-INF/classes/ + org/javathink/ + HelloServlet.class。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 3,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 7,
      "answer": "D"
    },
    "wrongExplanation": "classes 是根，包名的点要换成目录斜线，不能省掉 org/javathink。"
  },
  {
    "type": "choice",
    "num": 8,
    "stem": "下列关于 Servlet 的功能描述，不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Servlet 可以创建并返回一个基于客户请求信息的完整 HTML 页面"
      },
      {
        "key": "B",
        "text": "Servlet 可以创建可嵌入现有 HTML 页面中的一部分 HTML 内容"
      },
      {
        "key": "C",
        "text": "Servlet 可以与其他 Web 服务器资源进行通信"
      },
      {
        "key": "D",
        "text": "Servlet 默认会顺序处理多个客户端的 HTTP 请求"
      }
    ],
    "id": "c-8-7",
    "answer": "D",
    "explanation": "Servlet 默认可并发处理多个请求，不是排队逐个处理，所以错误项是 D。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 4,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 8,
      "answer": "D"
    },
    "wrongExplanation": "一个 Servlet 实例可被多个请求线程使用；不要把实例少记成请求串行。"
  },
  {
    "type": "choice",
    "num": 9,
    "stem": "下列对 HttpServlet 类描述错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "HttpServlet 类是针对使用 HTTP，访问 Web 服务器的 Servlet 类的封装"
      },
      {
        "key": "B",
        "text": "HttpServlet 类通过实现 Servlet 接口，能够提供 HTTP 的功能"
      },
      {
        "key": "C",
        "text": "HttpServlet 类的 service() 方法实现了不同 HTTP 方法分发的功能"
      },
      {
        "key": "D",
        "text": "HttpServlet 类的子类可以实现 doPost() 方法处理 HTTP 的 Post 请求"
      }
    ],
    "id": "c-9-8",
    "answer": "B",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 5,
      "recordedAnswer": "B",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 9,
      "answer": "B"
    },
    "explanation": "按老师题库选 B。继承链记：HttpServlet → GenericServlet → Servlet 接口；service 再按 HTTP 方法分发。",
    "wrongExplanation": "B 的表述没有区分直接继承和间接实现；不要记成 HttpServlet 与 Servlet 接口完全无关。"
  },
  {
    "type": "choice",
    "num": 10,
    "stem": "下面不属于 @WebServlet 注解属性的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "name"
      },
      {
        "key": "B",
        "text": "asyncSupported"
      },
      {
        "key": "C",
        "text": "urlPatterns"
      },
      {
        "key": "D",
        "text": "params"
      },
      {
        "key": "E",
        "text": "loadOnStartup"
      },
      {
        "key": "F",
        "text": "value"
      }
    ],
    "id": "c-10-9",
    "answer": "D",
    "explanation": "初始化参数属性叫 initParams，不叫 params；所以选 D。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 6,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 10,
      "answer": "D"
    },
    "wrongExplanation": "name、asyncSupported、urlPatterns、loadOnStartup、value 都是这里要认的注解属性。"
  },
  {
    "type": "choice",
    "num": 11,
    "stem": "下列关于 ServletConfig 接口说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "ServletConfig 接口是一个由 Servlet 容器创建并使用的对象"
      },
      {
        "key": "B",
        "text": "ServletConfig 接口用于在 Servlet 初始化时读取初始化参数"
      },
      {
        "key": "C",
        "text": "ServletConfig 接口通过 getInitParameters() 方法读取初始化参数"
      },
      {
        "key": "D",
        "text": "ServletConfig 接口的 getServletContext() 方法可以返回当前的 Servlet 环境对象"
      }
    ],
    "id": "c-11-10",
    "answer": "C",
    "explanation": "一个参数用 getInitParameter，参数名集合用 getInitParameterNames；没有 getInitParameters。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 7,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 11,
      "answer": "C"
    },
    "wrongExplanation": "看清结尾：Parameter 与 ParameterNames 存在，Parameters 不存在。"
  },
  {
    "type": "choice",
    "num": 12,
    "stem": "下列关于 ServletRequest 接口能处理的事情中，不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "找到当前 HTTP 请求的主机名和端口号"
      },
      {
        "key": "B",
        "text": "通过 request 对象的属性，传递数据到 JSP 中"
      },
      {
        "key": "C",
        "text": "通过 request 对象，获取输入流和输出流对象"
      },
      {
        "key": "D",
        "text": "启动异步处理的 AsyncContext 对象"
      }
    ],
    "id": "c-12-11",
    "answer": "C",
    "explanation": "request 负责读请求，response 负责写响应；request 不能同时提供输出流。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 8,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 12,
      "answer": "C"
    },
    "wrongExplanation": "记“请求进、响应出”：输入流找 request，输出流找 response。"
  },
  {
    "type": "choice",
    "num": 13,
    "stem": "下面关于 HttpServletResponse 接口，描述不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "HttpServletResponse 接口，描述了对客户端的 HTTP 响应信息"
      },
      {
        "key": "B",
        "text": "JSP 中的内建对象 response 是一个 HttpServletResponse 实例"
      },
      {
        "key": "C",
        "text": "调用 setCharacterEncoding() 方法，可以设置回应流的编码格式"
      },
      {
        "key": "D",
        "text": "调用 getCookies() 方法，可以获取输出流中的所有 cookie 信息"
      }
    ],
    "id": "c-13-12",
    "answer": "D",
    "explanation": "读 Cookie 找 request.getCookies；发 Cookie 找 response.addCookie。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 9,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 13,
      "answer": "D"
    },
    "wrongExplanation": "response 不用 getCookies 读取所谓“输出流中的 Cookie”；本题 D 错。"
  },
  {
    "type": "choice",
    "num": 14,
    "stem": "创建 JSP 项目，配置文件 web.xml 应该在 Web 应用的（ ）目录中。",
    "options": [
      {
        "key": "A",
        "text": "admin"
      },
      {
        "key": "B",
        "text": "servlet"
      },
      {
        "key": "C",
        "text": "WEB-INF"
      },
      {
        "key": "D",
        "text": "WebRoot"
      }
    ],
    "id": "c-14-13",
    "answer": "C",
    "explanation": "部署描述文件固定记 WEB-INF/web.xml。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 10,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 14,
      "answer": "C"
    },
    "wrongExplanation": "web.xml 在应用内部的 WEB-INF 下，不是任意 WebRoot 根目录。"
  },
  {
    "type": "choice",
    "num": 15,
    "stem": "Servlet 的初始化参数只能在 Servlet 的（ ）方法中获取。",
    "options": [
      {
        "key": "A",
        "text": "doPost()"
      },
      {
        "key": "B",
        "text": "doGet()"
      },
      {
        "key": "C",
        "text": "init()"
      },
      {
        "key": "D",
        "text": "destroy()"
      }
    ],
    "id": "c-15-14",
    "answer": "C",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 11,
      "recordedAnswer": "C",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 15,
      "answer": "C"
    },
    "explanation": "按老师答案选 init()。记忆点是初始化阶段读取初始化参数。",
    "wrongExplanation": "题干的“只能”不宜推广：初始化之后也可通过配置对象读取；考试按老师选 C。"
  },
  {
    "type": "choice",
    "num": 16,
    "stem": "以下对象，不是由 Servlet 容器创建的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "自定义 HttpServlet 类的实例"
      },
      {
        "key": "B",
        "text": "ServletException 实例"
      },
      {
        "key": "C",
        "text": "ServletContext 实例"
      },
      {
        "key": "D",
        "text": "ServletRequest 实例"
      },
      {
        "key": "E",
        "text": "ServletConfig 实例"
      }
    ],
    "id": "c-16-15",
    "answer": "B",
    "explanation": "本题区分容器管理对象与异常对象，ServletException 是异常类，选 B。",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 12,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 16,
      "answer": "B"
    },
    "wrongExplanation": "不要把“Servlet 开头”都当容器生命周期对象；异常可以由程序代码创建。"
  },
  {
    "type": "choice",
    "num": 17,
    "stem": "关于转发与重定向，描述不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "转发只能在同一个 Web 应用下的资源间跳转，重定向可以访问其他 Web 应用的资源"
      },
      {
        "key": "B",
        "text": "转发和重定向的资源路径，可以使用相对路径，也可以使用绝对路径"
      },
      {
        "key": "C",
        "text": "转发是一次 HTTP 请求，重定向是两次 HTTP 请求"
      },
      {
        "key": "D",
        "text": "转发不会刷新浏览器地址栏，重定向会刷新浏览器地址栏"
      }
    ],
    "id": "c-17-16",
    "answer": "B",
    "topic": "Servlet基础",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 2,
      "num": 13,
      "recordedAnswer": "B",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 17,
      "answer": "B"
    },
    "explanation": "按老师题库选 B。核心区别记：转发一次请求、地址不变；重定向产生新请求、地址改变。",
    "wrongExplanation": "路径的相对、绝对含义取决于调用 API 和上下文，不能用一句话概括所有情况；本题固定记 B。"
  },
  {
    "type": "choice",
    "num": 18,
    "stem": "（ ）可在 JSP 页面出现该指令的位置处静态插入一个文件。",
    "options": [
      {
        "key": "A",
        "text": "page 指令标签"
      },
      {
        "key": "B",
        "text": "page 指令的 import 属性"
      },
      {
        "key": "C",
        "text": "include 指令标签"
      },
      {
        "key": "D",
        "text": "include 动作标签"
      }
    ],
    "id": "c-18-17",
    "answer": "C",
    "explanation": "静态插入用 include 指令：<%@ include file=\"...\" %>，翻译阶段合并。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 18,
      "answer": "C"
    },
    "wrongExplanation": "include 指令是静态包含，jsp:include 动作才是请求时动态包含。"
  },
  {
    "type": "choice",
    "num": 19,
    "stem": "在 JSP 中，使用 <jsp:useBean> 动作可以将 JavaBean 嵌入 JSP 页面，对 JavaBean 的访问范围不能是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "page"
      },
      {
        "key": "B",
        "text": "request"
      },
      {
        "key": "C",
        "text": "response"
      },
      {
        "key": "D",
        "text": "application"
      }
    ],
    "id": "c-19-18",
    "answer": "C",
    "explanation": "Bean 四种作用域：page、request、session、application；没有 response。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 2,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 19,
      "answer": "C"
    },
    "wrongExplanation": "response 是响应对象，不是存放 Bean 的四大作用域之一。"
  },
  {
    "type": "choice",
    "num": 20,
    "stem": "Page 指令的作用是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "用来定义整个 JSP 页面的一些属性和这些属性的值"
      },
      {
        "key": "B",
        "text": "用来在 JSP 页面内某处嵌入一个文件"
      },
      {
        "key": "C",
        "text": "使该 JSP 页面动态包含一个文件"
      },
      {
        "key": "D",
        "text": "指示 JSP 页面加载 Java plugin"
      }
    ],
    "id": "c-20-19",
    "answer": "A",
    "explanation": "page 指令管整页设置，例如 import、编码、错误页等属性。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 3,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 20,
      "answer": "A"
    },
    "wrongExplanation": "page 管页面属性；include 管包含；不要按“页面里插东西”误选。"
  },
  {
    "type": "choice",
    "num": 21,
    "stem": "关于 include 指令，下面表述错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "include 指令用于把资源文件嵌入当前页面中"
      },
      {
        "key": "B",
        "text": "include 指令可以嵌入动态页面和静态页面"
      },
      {
        "key": "C",
        "text": "file 属性是目标资源的路径和文件名"
      },
      {
        "key": "D",
        "text": "file 属性可以使用相对路径，也可以使用绝对路径"
      }
    ],
    "id": "c-21-20",
    "answer": "D",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 4,
      "recordedAnswer": "B",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 21,
      "answer": "D"
    },
    "explanation": "按老师题库记 D。include 指令的 file 指向要静态合并的资源，重点记“翻译时包含”。",
    "wrongExplanation": "不要把 Web 资源路径与任意文件系统绝对路径混为一谈；本题的路径表述按老师答案记 D。"
  },
  {
    "type": "choice",
    "num": 22,
    "stem": "下列关于 <jsp:useBean> 说法，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "<jsp:useBean> 用于定位或实例化一个 JavaBeans 组件"
      },
      {
        "key": "B",
        "text": "<jsp:useBean> 首先会试图定位一个 Bean 实例，如果这个 Bean 不存在，那么 <jsp:useBean> 就会从一个 class 或模板中进行实例化"
      },
      {
        "key": "C",
        "text": "<jsp:useBean> 元素的主体通常包含有 <jsp:setProperty> 元素，用于设置 Bean 的属性值"
      },
      {
        "key": "D",
        "text": "如果这个 Bean 已经存在，<jsp:useBean> 能够定位它，那么主体中的内容将不会起作用"
      }
    ],
    "id": "c-22-21",
    "answer": "C",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 5,
      "recordedAnswer": "B",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 22,
      "answer": "C"
    },
    "explanation": "按老师题库记 C。useBean 先找再建，只有新建 Bean 时才执行标签体。",
    "wrongExplanation": "标签体里放 setProperty 实际是合法用法，不能背成语法禁止；本题仍按老师的 C 判分。"
  },
  {
    "type": "choice",
    "num": 23,
    "stem": "下面关于 jsp:setProperty 说法，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "jsp:setProperty 用来设置已经实例化的 Bean 对象的属性"
      },
      {
        "key": "B",
        "text": "name 属性表示要设置属性的是哪个 Bean"
      },
      {
        "key": "C",
        "text": "property 属性表示要设置哪个属性"
      },
      {
        "key": "D",
        "text": "param 指定用哪个请求参数作为 Bean 属性的值"
      },
      {
        "key": "E",
        "text": "value 属性用来指定 Bean 属性的值，value 和 param 参数可以同时使用"
      }
    ],
    "id": "c-23-22",
    "answer": "E",
    "explanation": "setProperty 的 value 直接给值，param 从请求参数取值，两者不能同时指定。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 6,
      "recordedAnswer": "E",
      "previousAnswer": "E"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 23,
      "answer": "E"
    },
    "wrongExplanation": "name 找 Bean，property 找属性；value 和 param 是两种取值方式，不要一起用。"
  },
  {
    "type": "choice",
    "num": 24,
    "stem": "下面对 out 对象的说法，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "out 对象用于输出字符型数据"
      },
      {
        "key": "B",
        "text": "out 对象的作用域范围是 application"
      },
      {
        "key": "C",
        "text": "out.newLine() 方法用来输出一个换行符"
      },
      {
        "key": "D",
        "text": "out.close() 方法用来关闭输出流"
      }
    ],
    "id": "c-24-23",
    "answer": "B",
    "explanation": "out 是当前 JSP 的字符输出对象 JspWriter，不是 application 域共享对象。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 7,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 24,
      "answer": "B"
    },
    "wrongExplanation": "“输出对象”不等于“全应用共享对象”；本题错在 B 的 application。"
  },
  {
    "type": "choice",
    "num": 25,
    "stem": "下面关于 request 对象的说法，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "request 对象是 ServletRequest 的一个实例"
      },
      {
        "key": "B",
        "text": "当客户端请求一个 JSP 网页时，JSP 引擎会将客户端的请求信息包装在一个 request 对象中"
      },
      {
        "key": "C",
        "text": "通过 request 对象，获取输入流和输出流对象"
      },
      {
        "key": "D",
        "text": "request.getParameter() 方法返回指定参数的值"
      }
    ],
    "id": "c-25-24",
    "answer": "C",
    "explanation": "request 读输入，response 写输出，因此 C 把两边职责混在一起了。",
    "topic": "JSP与JavaBean",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 25,
      "answer": "C"
    },
    "wrongExplanation": "getParameter 读取请求参数没问题；错误点是从 request 获取输出流。"
  },
  {
    "type": "choice",
    "num": 26,
    "stem": "在 JSP 文件中加载动态页面可以用（ ）。",
    "options": [
      {
        "key": "A",
        "text": "<%@ include file=\"fileName\" %> 指令"
      },
      {
        "key": "B",
        "text": "<jsp:include> 动作"
      },
      {
        "key": "C",
        "text": "page 指令"
      },
      {
        "key": "D",
        "text": "<jsp:forward> 动作"
      },
      {
        "key": "E",
        "text": "taglib 指令"
      }
    ],
    "id": "c-26-25",
    "answer": "B",
    "explanation": "动态包含记动作标签 jsp:include：运行到这里时包含目标执行结果。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 9,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 26,
      "answer": "B"
    },
    "wrongExplanation": "静态 include 指令合并源文件；动态 jsp:include 合并运行结果。"
  },
  {
    "type": "choice",
    "num": 27,
    "stem": "当要在 JSP 页面中使用自定义标签时，下面错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "在 tld 文件中定义标签"
      },
      {
        "key": "B",
        "text": "创建一个标签处理器"
      },
      {
        "key": "C",
        "text": "在 JSP 页面中使用 page 指令，引入这个标签的标签库"
      },
      {
        "key": "D",
        "text": "在 JSP 页面中使用 taglib 指令，引入这个标签的标签库"
      }
    ],
    "id": "c-27-26",
    "answer": "C",
    "explanation": "自定义标签用 taglib 指令引入，page 指令不负责导入标签库。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 10,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 27,
      "answer": "C"
    },
    "wrongExplanation": "page import 导 Java 类；taglib 导标签库，看到 C 的 page 就要警觉。"
  },
  {
    "type": "choice",
    "num": 28,
    "stem": "对于预定义 <%! 声明 %> 的说法，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "一次可声明多个变量和方法，只要以“;”结尾就行"
      },
      {
        "key": "B",
        "text": "一个声明仅在一个页面中有效"
      },
      {
        "key": "C",
        "text": "声明的变量将作为局部变量使用"
      },
      {
        "key": "D",
        "text": "声明信息不会在当前输出流中产生任何输出"
      }
    ],
    "id": "c-28-27",
    "answer": "C",
    "explanation": "<%! ... %> 声明生成 Servlet 的成员，不是方法里的局部变量。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 11,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 28,
      "answer": "C"
    },
    "wrongExplanation": "声明是成员；<% ... %> 脚本片段里的变量才通常是局部变量。"
  },
  {
    "type": "choice",
    "num": 29,
    "stem": "在 JSP 中使用 <jsp:getProperty> 标记时，不会出现的属性是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "name"
      },
      {
        "key": "B",
        "text": "value"
      },
      {
        "key": "C",
        "text": "property"
      },
      {
        "key": "D",
        "text": "scope"
      }
    ],
    "id": "c-29-28",
    "answer": "B",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 12,
      "recordedAnswer": "B、D",
      "previousAnswer": "B、D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 29,
      "answer": "B"
    },
    "explanation": "按老师题库选 B：getProperty 是取值，常用属性是 name 和 property，没有 value。",
    "wrongExplanation": "value 是给值的联想。该题 scope 也不是 getProperty 的属性，单选仍按老师记 B。"
  },
  {
    "type": "choice",
    "num": 30,
    "stem": "在 JSP 中调用 JavaBean 时，不会用到的标记是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "<jsp:Javabean>"
      },
      {
        "key": "B",
        "text": "<jsp:useBean>"
      },
      {
        "key": "C",
        "text": "<jsp:setProperty>"
      },
      {
        "key": "D",
        "text": "<jsp:getProperty>"
      }
    ],
    "id": "c-30-29",
    "answer": "A",
    "explanation": "JavaBean 标签记三件套：useBean、setProperty、getProperty；没有 jsp:Javabean。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 13,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 30,
      "answer": "A"
    },
    "wrongExplanation": "类名 JavaBean 不等于标签名；创建或定位对象用 useBean。"
  },
  {
    "type": "choice",
    "num": 31,
    "stem": "在 JSP 中如果要导入 java.io.* 包，应该使用（ ）指令。",
    "options": [
      {
        "key": "A",
        "text": "page"
      },
      {
        "key": "B",
        "text": "taglib"
      },
      {
        "key": "C",
        "text": "include"
      },
      {
        "key": "D",
        "text": "forward"
      }
    ],
    "id": "c-31-30",
    "answer": "A",
    "explanation": "导 Java 包用 page 的 import 属性：<%@ page import=\"java.io.*\" %>。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 14,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 31,
      "answer": "A"
    },
    "wrongExplanation": "taglib 导标签，include 包含文件，导包要找 page。"
  },
  {
    "type": "choice",
    "num": 32,
    "stem": "如果当前 JSP 页面出现异常，需要转到一个异常页，设置 page 指令的（ ）属性。",
    "options": [
      {
        "key": "A",
        "text": "Exception"
      },
      {
        "key": "B",
        "text": "isErrorPage"
      },
      {
        "key": "C",
        "text": "error"
      },
      {
        "key": "D",
        "text": "errorPage"
      }
    ],
    "id": "c-32-31",
    "answer": "D",
    "explanation": "errorPage 指定“出错去哪里”；isErrorPage 声明“我就是错误页”。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 15,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 32,
      "answer": "D"
    },
    "wrongExplanation": "题目要跳转目标，不是声明当前页身份，所以选 errorPage。"
  },
  {
    "type": "choice",
    "num": 33,
    "stem": "JSP 中的隐式注释为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "// 注释内容"
      },
      {
        "key": "B",
        "text": "<!-- 注释内容 -->"
      },
      {
        "key": "C",
        "text": "<%-- 注释内容 --%>"
      },
      {
        "key": "D",
        "text": "/* 注释内容 */"
      }
    ],
    "id": "c-33-32",
    "answer": "C",
    "explanation": "JSP 隐式注释是 <%-- ... --%>，不会作为页面内容发给浏览器。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 16,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 33,
      "answer": "C"
    },
    "wrongExplanation": "<!-- ... --> 是 HTML 注释，仍会进入响应源码；不要把它当 JSP 隐式注释。"
  },
  {
    "type": "choice",
    "num": 34,
    "stem": "下列（ ）指令定义在 JSP 编译时包含所需要的资源。",
    "options": [
      {
        "key": "A",
        "text": "include"
      },
      {
        "key": "B",
        "text": "page"
      },
      {
        "key": "C",
        "text": "taglib"
      },
      {
        "key": "D",
        "text": "forward"
      }
    ],
    "id": "c-34-33",
    "answer": "A",
    "explanation": "编译或翻译阶段包含资源，用 include 指令。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 17,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 34,
      "answer": "A"
    },
    "wrongExplanation": "看到“编译时”就联想静态 include，不是运行时的 jsp:include。"
  },
  {
    "type": "choice",
    "num": 35,
    "stem": "重定向应该使用（ ）方法。",
    "options": [
      {
        "key": "A",
        "text": "response.sendRedirect(\"login.jsp\")"
      },
      {
        "key": "B",
        "text": "request.sendRedirect(\"login.jsp\")"
      },
      {
        "key": "C",
        "text": "<jsp:forward page=\"login.jsp\"/>"
      },
      {
        "key": "D",
        "text": "<forward page=\"login.jsp\"/>"
      }
    ],
    "id": "c-35-34",
    "answer": "A",
    "explanation": "重定向由响应通知浏览器：response.sendRedirect(...)。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 18,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 35,
      "answer": "A"
    },
    "wrongExplanation": "request 不负责 sendRedirect；jsp:forward 是转发，不是重定向。"
  },
  {
    "type": "choice",
    "num": 36,
    "stem": "<jsp:useBean> 声明对象的默认有效范围为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "page"
      },
      {
        "key": "B",
        "text": "session"
      },
      {
        "key": "C",
        "text": "application"
      },
      {
        "key": "D",
        "text": "request"
      }
    ],
    "id": "c-36-35",
    "answer": "A",
    "explanation": "useBean 没写 scope 时默认 page，记“默认只在本页”。",
    "topic": "JSP与JavaBean",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 19,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 36,
      "answer": "A"
    },
    "wrongExplanation": "session、application 范围更大，必须显式指定，不能凭对象是用户信息就选 session。"
  },
  {
    "type": "choice",
    "num": 37,
    "stem": "某 JSP 程序中声明使用 JavaBean 的语句如下：\n<jsp:useBean id=\"user\" class=\"mypackage.User\" scope=\"page\"/>\n要取出该 JavaBean 的 loginName 属性值，以下语句正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "<jsp:getProperty name=\"user\" property=\"loginName\"/>"
      },
      {
        "key": "B",
        "text": "<jsp:getProperty id=\"user\" property=\"loginName\" />"
      },
      {
        "key": "C",
        "text": "<%=user.getLoginName()%>"
      },
      {
        "key": "D",
        "text": "<%=user.getProperty(\"loginName\")%>"
      }
    ],
    "id": "c-37-36",
    "answer": "A",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 20,
      "recordedAnswer": "A",
      "previousAnswer": "A、C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 37,
      "answer": "A"
    },
    "explanation": "按老师题库选 A：getProperty 用 name 指 Bean，用 property 指属性。",
    "wrongExplanation": "标签属性是 name，不是 id；C 的 getter 表达式也能取值，但本题单选按老师记 A。"
  },
  {
    "type": "choice",
    "num": 38,
    "stem": "以下（ ）选项不属于浏览器的功能。",
    "options": [
      {
        "key": "A",
        "text": "发送 HTTP 请求，并接收 HTTP 响应"
      },
      {
        "key": "B",
        "text": "解析并展现 JSP 代码样式"
      },
      {
        "key": "C",
        "text": "解析并运行 JavaScript 代码"
      },
      {
        "key": "D",
        "text": "解析并展现 HTML 代码样式"
      }
    ],
    "id": "c-38-37",
    "answer": "B",
    "explanation": "JSP 在服务器运行；浏览器接收并解析生成的 HTML、CSS、JavaScript。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 21,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 38,
      "answer": "B"
    },
    "wrongExplanation": "浏览器不能直接执行 JSP 源代码，所以 B 不属于浏览器功能。"
  },
  {
    "type": "choice",
    "num": 39,
    "stem": "以下（ ）选项不属于 Web 服务器的功能。",
    "options": [
      {
        "key": "A",
        "text": "接收 HTTP 请求，并回应 HTTP"
      },
      {
        "key": "B",
        "text": "动态编译 JSP 代码"
      },
      {
        "key": "C",
        "text": "运行并展示 JSP 页面"
      },
      {
        "key": "D",
        "text": "管理 Servlet 和 JSP 组件生命期"
      }
    ],
    "id": "c-39-38",
    "answer": "C",
    "explanation": "服务器执行 JSP 并生成响应，页面的解析展示交给浏览器，所以本题选 C。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 22,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 39,
      "answer": "C"
    },
    "wrongExplanation": "C 把“运行”和“展示”混在一起；别记成服务器完全不能运行 JSP。"
  },
  {
    "type": "choice",
    "num": 40,
    "stem": "下面（ ）选项属于解释型语言。",
    "options": [
      {
        "key": "A",
        "text": "HTML"
      },
      {
        "key": "B",
        "text": "JSP"
      },
      {
        "key": "C",
        "text": "Java"
      },
      {
        "key": "D",
        "text": "JavaScript"
      }
    ],
    "id": "c-40-39",
    "answer": "D",
    "explanation": "本题语言分类记 JavaScript 为解释型语言，选 D。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 23,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 40,
      "answer": "D"
    },
    "wrongExplanation": "HTML 是标记语言，JSP 是服务器页面技术；现代 JavaScript 引擎也会即时编译，不影响本题分类。"
  },
  {
    "type": "choice",
    "num": 41,
    "stem": "在会话范围内，查找 user 对象的密码，（ ）选项正确。",
    "options": [
      {
        "key": "A",
        "text": "${pageScope.user.pwd}"
      },
      {
        "key": "B",
        "text": "${requestScope.user.pwd}"
      },
      {
        "key": "C",
        "text": "${sessionScope.user.pwd}"
      },
      {
        "key": "D",
        "text": "${applicationScope.user.pwd}"
      }
    ],
    "id": "c-41-40",
    "answer": "C",
    "explanation": "会话域对应 sessionScope：${sessionScope.user.pwd}。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 41,
      "answer": "C"
    },
    "wrongExplanation": "四个前缀先看范围：page 页、request 请求、session 会话、application 应用。"
  },
  {
    "type": "choice",
    "num": 42,
    "stem": "下面（ ）选项不是 Jakarta EL 表达式的隐式对象。",
    "options": [
      {
        "key": "A",
        "text": "pageContext"
      },
      {
        "key": "B",
        "text": "page"
      },
      {
        "key": "C",
        "text": "header"
      },
      {
        "key": "D",
        "text": "cookie"
      }
    ],
    "id": "c-42-41",
    "answer": "B",
    "explanation": "EL 有 pageContext，没有名为 page 的隐式对象。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 2,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 42,
      "answer": "B"
    },
    "wrongExplanation": "JSP 的 page 隐式对象与 EL 的隐式对象名单不是一回事。"
  },
  {
    "type": "choice",
    "num": 43,
    "stem": "下列不属于核心库标签的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "choose"
      },
      {
        "key": "B",
        "text": "if"
      },
      {
        "key": "C",
        "text": "fmt"
      },
      {
        "key": "D",
        "text": "otherwise"
      }
    ],
    "id": "c-43-42",
    "answer": "C",
    "explanation": "choose、if、otherwise 属于核心库；fmt 是格式化标签库的常用前缀。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 43,
      "answer": "C"
    },
    "wrongExplanation": "核心常用 c:，格式化常用 fmt:，别把前缀当成核心标签。"
  },
  {
    "type": "choice",
    "num": 44,
    "stem": "下面不属于 JSTL 标签的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "核心标签库"
      },
      {
        "key": "B",
        "text": "国际化/格式化标签库"
      },
      {
        "key": "C",
        "text": "HTML 标签库"
      },
      {
        "key": "D",
        "text": "SQL 标签库"
      },
      {
        "key": "E",
        "text": "函数标签库"
      }
    ],
    "id": "c-44-43",
    "answer": "C",
    "explanation": "JSTL 记核心、格式化、SQL、XML、函数等库，没有单独的 HTML 标签库。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 2,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 44,
      "answer": "C"
    },
    "wrongExplanation": "普通 HTML 元素与 JSTL 标签不是同一套；本题选 C。"
  },
  {
    "type": "choice",
    "num": 45,
    "stem": "以下代码配置了一个自定义标签，这段代码应该位于（　）。\n<description>Spring Framework JSP Tag Library</description>\n<tlib-version>4.0</tlib-version>\n<short-name>spring</short-name>\n<uri>http://www.springframework.org/tags</uri>",
    "options": [
      {
        "key": "A",
        "text": "Tomcat 的 conf/server.xml 文件中"
      },
      {
        "key": "B",
        "text": "Jakarta Web 应用的 WEB-INF/web.xml 文件中"
      },
      {
        "key": "C",
        "text": "一个 tld 文件中"
      },
      {
        "key": "D",
        "text": "Jakarta Web 应用的 META-INF/context.xml 文件中"
      }
    ],
    "id": "c-45-44",
    "answer": "C",
    "explanation": "TLD 就是标签库描述文件，自定义标签的名称、处理类等元数据写在这里。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 3,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 45,
      "answer": "C"
    },
    "wrongExplanation": "server.xml 配服务器，web.xml 配应用部署；图里描述的是标签库，所以选 tld。"
  },
  {
    "type": "choice",
    "num": 46,
    "stem": "以下不属于 <c:forEach> 标签属性的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "var"
      },
      {
        "key": "B",
        "text": "value"
      },
      {
        "key": "C",
        "text": "items"
      },
      {
        "key": "D",
        "text": "varStatus"
      }
    ],
    "id": "c-46-45",
    "answer": "B",
    "explanation": "forEach 记 items 数据、var 当前项、varStatus 状态；没有 value。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 4,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 46,
      "answer": "B"
    },
    "wrongExplanation": "value 常见于 c:out、c:set，不是 c:forEach 的集合入口。"
  },
  {
    "type": "choice",
    "num": 47,
    "stem": "如下数据类型中，<c:forEach> 标签不能迭代的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "java.util.Collection"
      },
      {
        "key": "B",
        "text": "静态数组"
      },
      {
        "key": "C",
        "text": "java.util.Map"
      },
      {
        "key": "D",
        "text": "org.w3c.dom.Node"
      },
      {
        "key": "E",
        "text": "java.util.Iterator"
      }
    ],
    "id": "c-47-46",
    "answer": "D",
    "explanation": "forEach 能遍历集合、数组、Map、Iterator；单个 DOM Node 不在本题支持类型中。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 5,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 47,
      "answer": "D"
    },
    "wrongExplanation": "XML 节点看起来有子节点，不等于单个 Node 可直接作为这里的迭代数据。"
  },
  {
    "type": "choice",
    "num": 48,
    "stem": "以下不属于 <c:out> 标签属性的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "var"
      },
      {
        "key": "B",
        "text": "value"
      },
      {
        "key": "C",
        "text": "escapeXml"
      },
      {
        "key": "D",
        "text": "default"
      }
    ],
    "id": "c-48-47",
    "answer": "A",
    "explanation": "c:out 直接输出：value 给内容、default 给缺省、escapeXml 管转义，没有 var。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 6,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 48,
      "answer": "A"
    },
    "wrongExplanation": "var 是给变量起名的常见属性；c:out 是输出，不负责用 var 存结果。"
  },
  {
    "type": "choice",
    "num": 49,
    "stem": "下面关于 session 对象说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "session 对象的类型是 HttpSession"
      },
      {
        "key": "B",
        "text": "session 对象提供 HTTP 服务器和 HTTP 客户端之间的会话"
      },
      {
        "key": "C",
        "text": "session 可以跨 HTTP 请求储存访问者的一些特定信息"
      },
      {
        "key": "D",
        "text": "当用户在同一站点的页面之间跳转时，存储在 session 对象中的变量不会丢失"
      }
    ],
    "id": "c-49-48",
    "answer": "B",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 1,
      "recordedAnswer": "D",
      "previousAnswer": "争议"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 49,
      "answer": "B"
    },
    "explanation": "按老师题库记 B。session 的记忆核心：同一用户、跨多个请求保存信息。",
    "wrongExplanation": "B 的概括有歧义，不能据此否认会话功能；考试记 B，知识点记“同用户跨请求”。"
  },
  {
    "type": "choice",
    "num": 50,
    "stem": "下列关于 application 对象说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "application 对象在 Tomcat 启动时自动创建"
      },
      {
        "key": "B",
        "text": "application 对象用来存储所有用户间的共享信息"
      },
      {
        "key": "C",
        "text": "application 对象可以在 Web 应用程序运行期间持久地保持数据"
      },
      {
        "key": "D",
        "text": "在集群环境中，application 对象可用于存储所有站点的页面单击次数"
      }
    ],
    "id": "c-50-49",
    "answer": "D",
    "explanation": "application 对应当前 Web 应用的 ServletContext，不会自动变成集群各节点的共享内存。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 2,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 50,
      "answer": "D"
    },
    "wrongExplanation": "单机应用内共享不等于集群全局共享；集群计数通常需要外部共享存储。"
  },
  {
    "type": "choice",
    "num": 51,
    "stem": "不能在不同用户之间共享数据的方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "利用 cookie"
      },
      {
        "key": "B",
        "text": "利用文件系统"
      },
      {
        "key": "C",
        "text": "利用数据库"
      },
      {
        "key": "D",
        "text": "利用 ServletContext 对象"
      }
    ],
    "id": "c-51-50",
    "answer": "A",
    "explanation": "Cookie 保存在各自客户端，不能直接作为不同用户之间的共享存储。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 3,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 51,
      "answer": "A"
    },
    "wrongExplanation": "共享数据可放数据库、共享文件或应用上下文；Cookie 跟各自浏览器走。"
  },
  {
    "type": "choice",
    "num": 52,
    "stem": "session 对象的（ ）方法用于判断是否开始了新会话。",
    "options": [
      {
        "key": "A",
        "text": "begin()"
      },
      {
        "key": "B",
        "text": "isNewSessionID()"
      },
      {
        "key": "C",
        "text": "invalidate()"
      },
      {
        "key": "D",
        "text": "isNew()"
      }
    ],
    "id": "c-52-51",
    "answer": "D",
    "explanation": "判断新会话用 isNew()；invalidate() 是使会话失效。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 4,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 52,
      "answer": "D"
    },
    "wrongExplanation": "看方法含义：New 是新建判断，invalidate 是销毁，别被自造方法名干扰。"
  },
  {
    "type": "choice",
    "num": 53,
    "stem": "如果编写一个计数器程序，用来记载当前网站的页面访问量，最好采用 JSP 中的（ ）对象计数。",
    "options": [
      {
        "key": "A",
        "text": "page"
      },
      {
        "key": "B",
        "text": "session"
      },
      {
        "key": "C",
        "text": "request"
      },
      {
        "key": "D",
        "text": "application"
      }
    ],
    "id": "c-53-52",
    "answer": "D",
    "explanation": "全站访问计数需要跨用户共享，题目选 application。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 5,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 53,
      "answer": "D"
    },
    "wrongExplanation": "page 太小、request 太短、session 只管一个用户；实际并发更新还要保证线程安全。"
  },
  {
    "type": "choice",
    "num": 54,
    "stem": "Jakarta EE 中，HttpSession 接口位于（ ）包中。",
    "options": [
      {
        "key": "A",
        "text": "jakarta.servlet"
      },
      {
        "key": "B",
        "text": "jakarta.servlet.http"
      },
      {
        "key": "C",
        "text": "jakarta.servlet.http.session"
      },
      {
        "key": "D",
        "text": "jakarta.servlet.session"
      }
    ],
    "id": "c-54-53",
    "answer": "B",
    "explanation": "HTTP 会话接口放在 jakarta.servlet.http 包里。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 6,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 54,
      "answer": "B"
    },
    "wrongExplanation": "session 是功能名称，不代表存在 jakarta.servlet.session 包。"
  },
  {
    "type": "choice",
    "num": 55,
    "stem": "关于 ServletContext 的表述，不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "上下文对象是用来存储全局范围信息的对象"
      },
      {
        "key": "B",
        "text": "一个 Web 应用只有一个上下文对象"
      },
      {
        "key": "C",
        "text": "当服务器关闭的时候，上下文对象不会销毁"
      },
      {
        "key": "D",
        "text": "当服务器启动的时候，就会为每一个应用创建一个上下文对象"
      }
    ],
    "id": "c-55-54",
    "answer": "C",
    "explanation": "ServletContext 随应用启动而建立，应用停止或卸载时会销毁。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 7,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 55,
      "answer": "C"
    },
    "wrongExplanation": "“全应用共享”不等于“永不销毁”，所以 C 错。"
  },
  {
    "type": "choice",
    "num": 56,
    "stem": "以下（ ）不是由 Servlet 容器创建的。",
    "options": [
      {
        "key": "A",
        "text": "session 对象"
      },
      {
        "key": "B",
        "text": "application 对象"
      },
      {
        "key": "C",
        "text": "cookie 对象"
      },
      {
        "key": "D",
        "text": "page 对象"
      },
      {
        "key": "E",
        "text": "request 对象"
      }
    ],
    "id": "c-56-55",
    "answer": "C",
    "explanation": "本题选 Cookie：应用代码通常 new Cookie，再交给 response 发送。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 8,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 56,
      "answer": "C"
    },
    "wrongExplanation": "request、session、application 等由容器管理；不要因为 Cookie 跟会话有关就选容器自动创建。"
  },
  {
    "type": "choice",
    "num": 57,
    "stem": "首次访问一个自定义 HttpServlet 时，不会创建（ ）。",
    "options": [
      {
        "key": "A",
        "text": "ServletRequest 对象"
      },
      {
        "key": "B",
        "text": "ServletResponse 对象"
      },
      {
        "key": "C",
        "text": "ServletContext 对象"
      },
      {
        "key": "D",
        "text": "ServletConfig 对象"
      }
    ],
    "id": "c-57-56",
    "answer": "C",
    "explanation": "ServletContext 在应用启动时已有，不必等首次请求再创建。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 9,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 57,
      "answer": "C"
    },
    "wrongExplanation": "首次访问可能触发 Servlet 初始化，但应用上下文的生命周期更早。"
  },
  {
    "type": "choice",
    "num": 58,
    "stem": "以下选项（ ）用于在 Servlet 中删除指定的 cookie 对象。",
    "options": [
      {
        "key": "A",
        "text": "response.deleteCookie(cookie);"
      },
      {
        "key": "B",
        "text": "cookie.setMaxAge(0); response.addCookie(cookie);"
      },
      {
        "key": "C",
        "text": "cookie.setMaxAge(-1); response.addCookie(cookie);"
      },
      {
        "key": "D",
        "text": "request.deleteCookie(cookie);"
      }
    ],
    "id": "c-58-57",
    "answer": "B",
    "explanation": "删除 Cookie：MaxAge 设为 0，再 addCookie 发给浏览器。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 6,
      "num": 10,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 58,
      "answer": "B"
    },
    "wrongExplanation": "-1 是浏览器会话期 Cookie，不是立即删除；删除还需匹配原 Cookie 的路径、域。"
  },
  {
    "type": "choice",
    "num": 59,
    "stem": "所有的过滤器都应该实现（ ）接口。",
    "options": [
      {
        "key": "A",
        "text": "Filter"
      },
      {
        "key": "B",
        "text": "FilterConfig"
      },
      {
        "key": "C",
        "text": "FilterChain"
      },
      {
        "key": "D",
        "text": "FilterName"
      }
    ],
    "id": "c-59-58",
    "answer": "A",
    "explanation": "过滤器实现 Filter；配置是 FilterConfig，链条是 FilterChain。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 1,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 59,
      "answer": "A"
    },
    "wrongExplanation": "先按角色分：干活用 Filter，读配置用 Config，放行用 Chain。"
  },
  {
    "type": "choice",
    "num": 60,
    "stem": "（ ）不属于过滤器的生命期管理方法。",
    "options": [
      {
        "key": "A",
        "text": "过滤器构造函数"
      },
      {
        "key": "B",
        "text": "init() 方法"
      },
      {
        "key": "C",
        "text": "destroy() 方法"
      },
      {
        "key": "D",
        "text": "service() 方法"
      }
    ],
    "id": "c-60-59",
    "answer": "D",
    "explanation": "Servlet 处理请求叫 service；Filter 过滤请求叫 doFilter。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 2,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 60,
      "answer": "D"
    },
    "wrongExplanation": "init、destroy 两者都常见；service 不是过滤器的处理方法。"
  },
  {
    "type": "choice",
    "num": 61,
    "stem": "（ ）不属于 FilterConfig 接口。",
    "options": [
      {
        "key": "A",
        "text": "getInitParameter()"
      },
      {
        "key": "B",
        "text": "getInitParameterNames()"
      },
      {
        "key": "C",
        "text": "getFilter()"
      },
      {
        "key": "D",
        "text": "getServletContext()"
      }
    ],
    "id": "c-61-60",
    "answer": "C",
    "explanation": "FilterConfig 读参数、拿上下文；没有 getFilter()。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 3,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 61,
      "answer": "C"
    },
    "wrongExplanation": "getInitParameter、getInitParameterNames、getServletContext 是配置接口的记忆组合。"
  },
  {
    "type": "choice",
    "num": 62,
    "stem": "（ ）属于 FilterChain 接口。",
    "options": [
      {
        "key": "A",
        "text": "doFilter()"
      },
      {
        "key": "B",
        "text": "doChain()"
      },
      {
        "key": "C",
        "text": "getFilter()"
      },
      {
        "key": "D",
        "text": "getChain()"
      }
    ],
    "id": "c-62-61",
    "answer": "A",
    "explanation": "FilterChain.doFilter(...) 把请求交给下一个过滤器或目标资源。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 4,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 62,
      "answer": "A"
    },
    "wrongExplanation": "接口名叫 Chain，方法仍叫 doFilter，不叫 doChain。"
  },
  {
    "type": "choice",
    "num": 63,
    "stem": "Servlet API 中定义了一些事件类型，下列说法不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Servlet 上下文相关事件"
      },
      {
        "key": "B",
        "text": "ServletRequest 相关事件"
      },
      {
        "key": "C",
        "text": "Cookie 相关事件"
      },
      {
        "key": "D",
        "text": "HttpSession 相关事件"
      }
    ],
    "id": "c-63-62",
    "answer": "C",
    "explanation": "监听事件按应用上下文、请求、会话分组；没有本题所说的 Cookie 事件组。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 63,
      "answer": "C"
    },
    "wrongExplanation": "Cookie 是客户端状态载体，不对应这一组 Servlet 生命周期监听接口。"
  },
  {
    "type": "choice",
    "num": 64,
    "stem": "给 application 对象设置属性信息时，会触发（ ）事件。",
    "options": [
      {
        "key": "A",
        "text": "HttpSessionListener"
      },
      {
        "key": "B",
        "text": "ServletContextListener"
      },
      {
        "key": "C",
        "text": "ServletContextAttributeListener"
      },
      {
        "key": "D",
        "text": "ServletRequestAttributeListener"
      }
    ],
    "id": "c-64-63",
    "answer": "C",
    "explanation": "application 属性变动：ServletContext + Attribute + Listener。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 2,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 64,
      "answer": "C"
    },
    "wrongExplanation": "看“属性”必须带 Attribute；ServletContextListener 只监听上下文生命周期。"
  },
  {
    "type": "choice",
    "num": 65,
    "stem": "统计在线用户的数量，应该使用（ ）监听器。",
    "options": [
      {
        "key": "A",
        "text": "ServletRequestListener"
      },
      {
        "key": "B",
        "text": "HttpSessionListener"
      },
      {
        "key": "C",
        "text": "ServletContextListener"
      },
      {
        "key": "D",
        "text": "PageListener"
      }
    ],
    "id": "c-65-64",
    "answer": "B",
    "explanation": "在线用户按会话增减统计，选 HttpSessionListener。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 3,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 65,
      "answer": "B"
    },
    "wrongExplanation": "一次请求不等于一个用户；请求监听适合访问次数，会话监听适合题库中的在线人数。"
  },
  {
    "type": "choice",
    "num": 66,
    "stem": "统计 Web 站点的被访问次数，应该使用（ ）监听器。",
    "options": [
      {
        "key": "A",
        "text": "ServletRequestListener"
      },
      {
        "key": "B",
        "text": "HttpSessionListener"
      },
      {
        "key": "C",
        "text": "ServletContextListener"
      },
      {
        "key": "D",
        "text": "PageListener"
      }
    ],
    "id": "c-66-65",
    "answer": "A",
    "explanation": "访问次数按请求来数，选 ServletRequestListener。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 4,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 66,
      "answer": "A"
    },
    "wrongExplanation": "用户可发多个请求，不能用 Session 数替代访问请求数。"
  },
  {
    "type": "choice",
    "num": 67,
    "stem": "在 Tomcat 启动时读取配置文件、加载对象，应该使用（ ）监听器。",
    "options": [
      {
        "key": "A",
        "text": "ServletRequestListener"
      },
      {
        "key": "B",
        "text": "HttpSessionListener"
      },
      {
        "key": "C",
        "text": "ServletContextListener"
      },
      {
        "key": "D",
        "text": "ServletContextEvent"
      }
    ],
    "id": "c-67-66",
    "answer": "C",
    "explanation": "应用启动初始化资源，用 ServletContextListener 的 contextInitialized。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 5,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 67,
      "answer": "C"
    },
    "wrongExplanation": "Request 是每次请求，Session 是每个会话；启动时机要找 Context。"
  },
  {
    "type": "choice",
    "num": 68,
    "stem": "使用 form 表单上传图片或文件，如下属性配置不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "method=\"post\""
      },
      {
        "key": "B",
        "text": "action=\"<%=basePath%>FileSvl\""
      },
      {
        "key": "C",
        "text": "enctype=\"multipart\""
      },
      {
        "key": "D",
        "text": "name=\"myform\""
      }
    ],
    "id": "c-68-67",
    "answer": "C",
    "explanation": "文件上传的 enctype 要完整写 multipart/form-data。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 9,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 68,
      "answer": "C"
    },
    "wrongExplanation": "只有 multipart 少了 /form-data，配置不完整，所以选 C。"
  },
  {
    "type": "choice",
    "num": 69,
    "stem": "使用（　）不能实现在 Servlet 中接收浏览器上传的实体文件。",
    "options": [
      {
        "key": "A",
        "text": "SmartUpload"
      },
      {
        "key": "B",
        "text": "Apache 的 FileUpload"
      },
      {
        "key": "C",
        "text": "form 表单"
      },
      {
        "key": "D",
        "text": "Part"
      }
    ],
    "id": "c-69-68",
    "answer": "C",
    "explanation": "form 在浏览器端负责发送；Servlet 端接收可用 Part 或相应上传库。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 9,
      "num": 2,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 69,
      "answer": "C"
    },
    "wrongExplanation": "题目问“接收”，不是“发送”；表单本身不是服务器接收工具。"
  },
  {
    "type": "choice",
    "num": 70,
    "stem": "（　）方法不属于接口 Part。",
    "options": [
      {
        "key": "A",
        "text": "getSize()"
      },
      {
        "key": "B",
        "text": "write(String fileName)"
      },
      {
        "key": "C",
        "text": "getInputStream()"
      },
      {
        "key": "D",
        "text": "getWriter()"
      }
    ],
    "id": "c-70-69",
    "answer": "D",
    "explanation": "Part 代表上传部件：能看大小、写文件、读输入流，没有 getWriter。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 9,
      "num": 3,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 70,
      "answer": "D"
    },
    "wrongExplanation": "读上传内容用 getInputStream；Writer 是字符输出的联想，别放到 Part 上。"
  },
  {
    "type": "choice",
    "num": 71,
    "stem": "XMLHttpRequest 对象发送请求后，状态值 readyState 个数为（　）。",
    "options": [
      {
        "key": "A",
        "text": "3个"
      },
      {
        "key": "B",
        "text": "4个"
      },
      {
        "key": "C",
        "text": "5个"
      },
      {
        "key": "D",
        "text": "6个"
      }
    ],
    "id": "c-71-70",
    "answer": "C",
    "explanation": "readyState 从 0 到 4，共 5 个状态。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 1,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 71,
      "answer": "C"
    },
    "wrongExplanation": "最大值是 4，不等于只有 4 个；别漏掉初始状态 0。"
  },
  {
    "type": "choice",
    "num": 72,
    "stem": "使用 AJAX 会带来很多好处，不是 AJAX 的好处的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "减少了 Web 服务器的并发压力"
      },
      {
        "key": "B",
        "text": "局部刷新页面"
      },
      {
        "key": "C",
        "text": "用户反馈更及时"
      },
      {
        "key": "D",
        "text": "利用客户端闲暇时间下载数据"
      }
    ],
    "id": "c-72-71",
    "answer": "D",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 2,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 72,
      "answer": "D"
    },
    "explanation": "按老师题库选 D。AJAX 重点记异步交互、局部更新、反馈及时。",
    "wrongExplanation": "不要把“客户端闲暇下载”当 AJAX 的定义；AJAX 也不保证降低服务器压力。"
  },
  {
    "type": "choice",
    "num": 73,
    "stem": "下面（　）技术，与 AJAX 无关。",
    "options": [
      {
        "key": "A",
        "text": "异步"
      },
      {
        "key": "B",
        "text": "CSS"
      },
      {
        "key": "C",
        "text": "XML"
      },
      {
        "key": "D",
        "text": "JS"
      }
    ],
    "id": "c-73-72",
    "answer": "B",
    "explanation": "AJAX 名称抓异步、JavaScript、XML；本题排除 CSS。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 3,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 73,
      "answer": "B"
    },
    "wrongExplanation": "CSS 管样式，可以配合 AJAX 页面，但不是题目要辨认的核心通信技术。"
  },
  {
    "type": "choice",
    "num": 74,
    "stem": "jQuery 的 AJAX 操作，依赖于下面（　）技术。",
    "options": [
      {
        "key": "A",
        "text": "DOM"
      },
      {
        "key": "B",
        "text": "JS 的异步"
      },
      {
        "key": "C",
        "text": "封装了 XMLHttpRequest"
      },
      {
        "key": "D",
        "text": "eval()"
      }
    ],
    "id": "c-74-73",
    "answer": "C",
    "explanation": "jQuery 的 AJAX 把原生 XMLHttpRequest 封装成更方便的调用。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 4,
      "recordedAnswer": "C",
      "previousAnswer": "C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 74,
      "answer": "C"
    },
    "wrongExplanation": "DOM 管页面结构，eval 执行字符串；题目问 AJAX 请求封装，要找 XHR。"
  },
  {
    "type": "choice",
    "num": 75,
    "stem": "JSON 与 XML 比较，下面不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "JSON 传输数据量小，XML 传输数据量大"
      },
      {
        "key": "B",
        "text": "XML 数据可以自描述，JSON 数据不能自描述"
      },
      {
        "key": "C",
        "text": "XML 和 JSON 都可以使用 DOM 解析"
      },
      {
        "key": "D",
        "text": "XML 中可以使用注释，JSON 不能使用注释"
      }
    ],
    "id": "c-75-74",
    "answer": "B",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 5,
      "recordedAnswer": "C",
      "previousAnswer": "B、C"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 75,
      "answer": "B"
    },
    "explanation": "JSON 的键名也能表达数据含义，不能断言 JSON 不能自描述，因此选 B。",
    "wrongExplanation": "不要记成只有 XML 才有描述性；JSON 常用 JSON.parse，XML 常用 DOM 等方式解析。"
  },
  {
    "type": "choice",
    "num": 76,
    "stem": "如下（　）方法，不属于 XMLHttpRequest 对象。",
    "options": [
      {
        "key": "A",
        "text": "abort()"
      },
      {
        "key": "B",
        "text": "send()"
      },
      {
        "key": "C",
        "text": "open()"
      },
      {
        "key": "D",
        "text": "getJson()"
      }
    ],
    "id": "c-76-75",
    "answer": "D",
    "explanation": "XHR 请求顺序记 open → send，取消用 abort；没有 getJson。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 6,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 76,
      "answer": "D"
    },
    "wrongExplanation": "getJSON 是 jQuery 的方法名称，不是 XMLHttpRequest 的 getJson。"
  },
  {
    "type": "choice",
    "num": 77,
    "stem": "使用 jQuery，不能发送 AJAX 请求的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "$.ajax({…})"
      },
      {
        "key": "B",
        "text": "$.get(\"test.php\", { name: \"John\", time: \"2pm\" })"
      },
      {
        "key": "C",
        "text": "$.post(\"test.php\", { 'choices[]': [\"Jon\", \"Susan\"] })"
      },
      {
        "key": "D",
        "text": "$.send(\"test.php\", { name: \"John\", time: \"2pm\" })"
      },
      {
        "key": "E",
        "text": "$.getJSON(\"test.js\", function(json){ … })"
      }
    ],
    "id": "c-77-76",
    "answer": "D",
    "explanation": "jQuery 常用 $.ajax、$.get、$.post、$.getJSON，没有标准的 $.send。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 7,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 77,
      "answer": "D"
    },
    "wrongExplanation": "send 是原生 XHR 的方法，别把它直接加到 $ 上。"
  },
  {
    "type": "choice",
    "num": 78,
    "stem": "下面（　）环境对象表示 Web 服务器异步环境。",
    "options": [
      {
        "key": "A",
        "text": "pageContext"
      },
      {
        "key": "B",
        "text": "AsyncContext"
      },
      {
        "key": "C",
        "text": "ServletContext"
      },
      {
        "key": "D",
        "text": "ApplicationContext"
      }
    ],
    "id": "c-78-77",
    "answer": "B",
    "explanation": "异步环境对象叫 AsyncContext：Async 异步，Context 环境。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 1,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 78,
      "answer": "B"
    },
    "wrongExplanation": "ServletContext 是应用上下文，不是单次请求的异步环境。"
  },
  {
    "type": "choice",
    "num": 79,
    "stem": "如何创建 AsyncContext 环境？（　）",
    "options": [
      {
        "key": "A",
        "text": "ServletRequest 接口直接调用 startAsync() 方法"
      },
      {
        "key": "B",
        "text": "request 对象调用 startAsync() 方法"
      },
      {
        "key": "C",
        "text": "new AsyncContext()"
      },
      {
        "key": "D",
        "text": "response 对象调用 startAsync() 方法"
      }
    ],
    "id": "c-79-78",
    "answer": "B",
    "explanation": "用当前 request 调用 startAsync()，取得 AsyncContext。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 2,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 79,
      "answer": "B"
    },
    "wrongExplanation": "ServletRequest 是接口名，不是可直接静态调用的对象；也不能 new 接口。"
  },
  {
    "type": "choice",
    "num": 80,
    "stem": "启动 AsyncContext 环境后，（　）会结束 response 对象的数据回应流。",
    "options": [
      {
        "key": "A",
        "text": "调用 AsyncContext 的 complete() 方法"
      },
      {
        "key": "B",
        "text": "异步操作异常退出"
      },
      {
        "key": "C",
        "text": "调用 response 的 close() 方法"
      },
      {
        "key": "D",
        "text": "异步超时关闭"
      }
    ],
    "id": "c-80-79",
    "answer": "A",
    "explanation": "异步处理完成后调用 AsyncContext.complete()，结束当前异步周期。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 3,
      "recordedAnswer": "A",
      "previousAnswer": "A"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 80,
      "answer": "A"
    },
    "wrongExplanation": "完成异步请求要找 complete，不是随意调用不存在的 response.close()。"
  },
  {
    "type": "choice",
    "num": 81,
    "stem": "在同一线程中，重复调用 ServletRequest.startAsync()，会发生的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "再次创建新的 AsyncContext 对象"
      },
      {
        "key": "B",
        "text": "再次初始化 AsyncContext 对象"
      },
      {
        "key": "C",
        "text": "返回相同的 AsyncContext 对象"
      },
      {
        "key": "D",
        "text": "二次调用不会做任何操作"
      }
    ],
    "id": "c-81-80",
    "answer": "C",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 4,
      "recordedAnswer": "C",
      "previousAnswer": "条件题"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 81,
      "answer": "C"
    },
    "explanation": "按老师题库记 C：同一请求的 startAsync 与同一 AsyncContext 相关。",
    "wrongExplanation": "不能记成任意连续调用都合法；同一异步周期内重复 startAsync 会受状态限制，合法重启通常发生在异步分派之后。"
  },
  {
    "type": "choice",
    "num": 82,
    "stem": "（　）方法不属于异步监听器 AsyncListener。",
    "options": [
      {
        "key": "A",
        "text": "onStartAsync()"
      },
      {
        "key": "B",
        "text": "onStopAsync()"
      },
      {
        "key": "C",
        "text": "onComplete()"
      },
      {
        "key": "D",
        "text": "onTimeout()"
      },
      {
        "key": "E",
        "text": "onError()"
      }
    ],
    "id": "c-82-81",
    "answer": "B",
    "explanation": "AsyncListener 四个回调：开始、完成、超时、出错；没有 onStopAsync。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 5,
      "recordedAnswer": "B",
      "previousAnswer": "B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 82,
      "answer": "B"
    },
    "wrongExplanation": "结束叫 onComplete，不叫 onStopAsync。"
  },
  {
    "type": "choice",
    "num": 83,
    "stem": "关于非阻塞 IO 的描述，以下选项描述不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "NIO 的底层是通过 ServletInputStream 和 ServletOutputStream 来实现的"
      },
      {
        "key": "B",
        "text": "ServletInputStream 设置 setReadListener() 监听器，可以实现非阻塞读"
      },
      {
        "key": "C",
        "text": "ServletOutputStream 设置 setWriteListener() 监听器，可以实现非阻塞写"
      },
      {
        "key": "D",
        "text": "非阻塞 IO 操作，在同步模式和异步模式下都支持"
      }
    ],
    "id": "c-83-82",
    "answer": "D",
    "explanation": "Servlet 非阻塞 IO 要在异步请求或升级连接等受支持状态中使用，不是普通同步模式随意可用。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 6,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 83,
      "answer": "D"
    },
    "wrongExplanation": "读写监听器是入口；D 把适用模式说得过宽，因此选 D。"
  },
  {
    "type": "choice",
    "num": 84,
    "stem": "（　）方法不属于 ReadListener 监听器。",
    "options": [
      {
        "key": "A",
        "text": "onDataAvailable()"
      },
      {
        "key": "B",
        "text": "onAllDataRead()"
      },
      {
        "key": "C",
        "text": "onError()"
      },
      {
        "key": "D",
        "text": "onReadReady()"
      }
    ],
    "id": "c-84-83",
    "answer": "D",
    "explanation": "ReadListener：有数据、读完、出错；没有 onReadReady。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 7,
      "recordedAnswer": "D",
      "previousAnswer": "D"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 84,
      "answer": "D"
    },
    "wrongExplanation": "读用 onDataAvailable，写用 onWritePossible，不要凭“Ready”编方法名。"
  },
  {
    "type": "choice",
    "num": 85,
    "stem": "（　）方法属于 WriteListener 监听器。",
    "options": [
      {
        "key": "A",
        "text": "onWritePossible()"
      },
      {
        "key": "B",
        "text": "onError()"
      },
      {
        "key": "C",
        "text": "onAllDataWrite()"
      },
      {
        "key": "D",
        "text": "onDataAvailable()"
      }
    ],
    "id": "c-85-84",
    "answer": "A",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 8,
      "recordedAnswer": "A",
      "previousAnswer": "A、B"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 85,
      "answer": "A"
    },
    "explanation": "按老师单选答案记 A：可写时回调 onWritePossible。",
    "wrongExplanation": "B 的 onError 实际也属于 WriteListener；本题只按老师固定选 A，别背成接口没有 onError。"
  },
  {
    "type": "choice",
    "num": 86,
    "stem": "关于 WebSocket 的描述，以下选项中错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "WebSocket 属于 HTML 5 规范"
      },
      {
        "key": "B",
        "text": "WebSocket 属于 Jakarta EE 10 规范"
      },
      {
        "key": "C",
        "text": "Jakarta EE 10 规范定义了在 Java 平台如何实现 WebSocket 服务端"
      },
      {
        "key": "D",
        "text": "WebSocket 与 Socket 属于同一个规范"
      }
    ],
    "id": "c-86-85",
    "answer": "D",
    "explanation": "WebSocket 与普通 Socket 不是同一套规范，本题错误项 D。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 86,
      "answer": "D"
    },
    "wrongExplanation": "都带 Socket 字样不代表同一种 API；WebSocket 有自己的握手、帧和浏览器接口。"
  },
  {
    "type": "choice",
    "num": 87,
    "stem": "关于 WebSocket 的描述，以下选项中错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "使用 JS 脚本，可以创建 WebSocket 对象"
      },
      {
        "key": "B",
        "text": "WebSocket 底层使用 HTTP，是请求/回应的交互模式"
      },
      {
        "key": "C",
        "text": "WebSocket 协议是 HTTP 的升级协议"
      },
      {
        "key": "D",
        "text": "WebSocket 协议与 HTTP 没有关系"
      }
    ],
    "id": "c-87-86",
    "answer": "D",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 87,
      "answer": "D"
    },
    "explanation": "按老师题库选 D：WebSocket 与 HTTP 有握手关联，不能说完全无关。",
    "wrongExplanation": "握手关联不等于始终请求/响应；连接建立后是双向通信，B 的表述也不严谨。"
  },
  {
    "type": "choice",
    "num": 88,
    "stem": "在 Jakarta EE WebSocket API 模型中，以下选项描述错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "WebSocket 的服务端，可以使用 Java 平台实现，也可以使用其他语言平台实现"
      },
      {
        "key": "B",
        "text": "一个逻辑 WebSocket 对象，在 Jakarta EE 中被称为 Endpoint 实例"
      },
      {
        "key": "C",
        "text": "Endpoint 是单例模式，多个用户共用同一个 Endpoint 对象"
      },
      {
        "key": "D",
        "text": "使用 @ServerEndpoint 注解，来声明一个 WebSocket 服务端"
      }
    ],
    "id": "c-88-87",
    "answer": "C",
    "explanation": "默认每个 WebSocket 连接有自己的 Endpoint 实例，不是所有用户共享一个。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 88,
      "answer": "C"
    },
    "wrongExplanation": "Endpoint 默认按连接区分；别把它和常见 Servlet 实例模型混记。"
  },
  {
    "type": "choice",
    "num": 89,
    "stem": "（　）事件，不属于 JS 创建的 WebSocket 对象。",
    "options": [
      {
        "key": "A",
        "text": "onopen()"
      },
      {
        "key": "B",
        "text": "onmessage()"
      },
      {
        "key": "C",
        "text": "onerror()"
      },
      {
        "key": "D",
        "text": "onready()"
      },
      {
        "key": "E",
        "text": "onclose()"
      }
    ],
    "id": "c-89-88",
    "answer": "D",
    "explanation": "WebSocket 常见事件：open、message、error、close；没有 ready。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 89,
      "answer": "D"
    },
    "wrongExplanation": "readyState 是状态属性，不等于存在 onready 事件。"
  },
  {
    "type": "choice",
    "num": 90,
    "stem": "以下选项中，不属于 HTTP/2 特点的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "连接多路复用"
      },
      {
        "key": "B",
        "text": "非阻塞 IO"
      },
      {
        "key": "C",
        "text": "HTTP 头压缩"
      },
      {
        "key": "D",
        "text": "服务器推送技术"
      }
    ],
    "id": "c-90-89",
    "answer": "B",
    "explanation": "HTTP/2 协议特点记多路复用、头压缩、服务器推送；非阻塞 IO 是实现方式。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 90,
      "answer": "B"
    },
    "wrongExplanation": "协议特性与服务器编程模型分开记，NIO 不是 HTTP/2 专属。"
  },
  {
    "type": "choice",
    "num": 91,
    "stem": "以下选项中，不属于 Tomcat 10.1 的连接器的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "BIO 连接器"
      },
      {
        "key": "B",
        "text": "NIO 连接器"
      },
      {
        "key": "C",
        "text": "AJP 连接器"
      },
      {
        "key": "D",
        "text": "APR 连接器"
      }
    ],
    "id": "c-91-90",
    "answer": "A",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 91,
      "answer": "A"
    },
    "explanation": "按老师题库单选 A，记 BIO 是传统阻塞 IO，本题要求排除它。",
    "wrongExplanation": "Tomcat 10.1 也移除了 APR 连接器，不能据此认定其余选项全都适用；考试按 A。"
  },
  {
    "type": "choice",
    "num": 92,
    "stem": "关于 HTTP/2 的服务器推送，以下选项中错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "在 Jakarta EE 10 的 Servlet 6.0 规范中定义了服务器推送"
      },
      {
        "key": "B",
        "text": "服务器推送，需要使用 NIO 连接器"
      },
      {
        "key": "C",
        "text": "在服务器空闲阶段，把资源推送给客户端浏览器，浏览器收到这些资源后会缓存到本地，从而减小了服务器的压力"
      },
      {
        "key": "D",
        "text": "服务器推送不能使用 HTTP/1.1 实现，目前只能使用 HTTP/2"
      }
    ],
    "id": "c-92-91",
    "answer": "C",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 92,
      "answer": "C"
    },
    "explanation": "HTTP/2 推送是提前提供可能需要的资源，不是专等服务器空闲才推。",
    "wrongExplanation": "推送不保证降低服务器压力，推错资源反而浪费；本题 C 的概括错误。"
  },
  {
    "type": "choice",
    "num": 93,
    "stem": "关于 PushBuilder 接口的描述，以下选项中错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "PushBuilder 实例，通过 request 对象创建"
      },
      {
        "key": "B",
        "text": "PushBuilder 既可以推送静态资源，也可以推送动态资源"
      },
      {
        "key": "C",
        "text": "path 没有默认值，在调用 push() 方法前，必须要设置资源的 path"
      },
      {
        "key": "D",
        "text": "Servlet 中调用 PushBuilder 推送资源，不会影响其他代码的执行速度"
      }
    ],
    "id": "c-93-92",
    "answer": "D",
    "explanation": "推送也要消耗线程调度、带宽等资源，不能说完全不影响执行速度。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 93,
      "answer": "D"
    },
    "wrongExplanation": "异步或推送都不等于零成本；看到“不会影响”这种绝对描述要谨慎。"
  },
  {
    "type": "choice",
    "num": 94,
    "stem": "以下选项中不能实现 JSON 数据与 Java 对象之间转换的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "net.sf.json.JSONArray"
      },
      {
        "key": "B",
        "text": "jakarta.json.bind.Jsonb;"
      },
      {
        "key": "C",
        "text": "jakarta.json.Json"
      },
      {
        "key": "D",
        "text": "com.fasterxml.jackson.databind.ObjectMapper"
      }
    ],
    "id": "c-94-93",
    "answer": "C",
    "explanation": "JSON-B 绑定 Bean，JSON-P 的 Json 主要创建读写器和 JSON 模型，不直接做 Bean 自动绑定。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 94,
      "answer": "C"
    },
    "wrongExplanation": "名字都带 Json，职责不同：bind 才强调 Java 对象绑定。"
  },
  {
    "type": "choice",
    "num": 95,
    "stem": "使用 JSON-B 与 JSON-P，实现 JSON 数据与 Java 对象之间的转换，（　）包不需要导入项目。",
    "options": [
      {
        "key": "A",
        "text": "jakarta.json.bind-api-3.0.jar"
      },
      {
        "key": "B",
        "text": "jakarta.json-api-2.1.jar"
      },
      {
        "key": "C",
        "text": "org.glassfish.json.javax.json-1.1.4"
      },
      {
        "key": "D",
        "text": "jackson-core-2.6.3.jar"
      },
      {
        "key": "E",
        "text": "org.eclipse.yasson.3.0"
      }
    ],
    "id": "c-95-94",
    "answer": "D",
    "explanation": "Jackson 是另一套 JSON 工具；JSON-B/JSON-P 这套组合不要求 jackson-core。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 95,
      "answer": "D"
    },
    "wrongExplanation": "认包名前缀：jakarta、Yasson 属于本题路线，jackson 是另一家实现路线；实际依赖版本还需配套。"
  },
  {
    "type": "choice",
    "num": 96,
    "stem": "以下方式中不能创建 jakarta.json.bind.Jsonb 实例的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "Jsonb jsonb = JsonbBuilder.create();"
      },
      {
        "key": "B",
        "text": "Jsonb jsonb = JsonbBuilder.newBuilder(\"foo.bar.ProviderImpl\").build();"
      },
      {
        "key": "C",
        "text": "Jsonb jsonb = new JsonbBuilder().build();"
      },
      {
        "key": "D",
        "text": "Jsonb jsonb = new CustomJsonbBuilder().build();"
      },
      {
        "key": "E",
        "text": "Jsonb jsonb = new Jsonb();"
      }
    ],
    "id": "c-96-95",
    "answer": "E",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 96,
      "answer": "E"
    },
    "explanation": "按老师题库选 E：Jsonb 是接口，不能直接 new Jsonb()；常用 JsonbBuilder.create()。",
    "wrongExplanation": "C 的直接 new JsonbBuilder() 实际也不成立，因为它是抽象类；不要背成所有 Builder 都可直接 new。"
  },
  {
    "type": "choice",
    "num": 97,
    "stem": "以下方法中不属于 jakarta.json.bind.Jsonb 接口的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "fromJson(String str, Class<T> type)"
      },
      {
        "key": "B",
        "text": "fromJson(Reader reader, Class<T> type)"
      },
      {
        "key": "C",
        "text": "toJson(Object object)"
      },
      {
        "key": "D",
        "text": "toJson(Reader reader, Class<T> type)"
      }
    ],
    "id": "c-97-96",
    "answer": "D",
    "explanation": "fromJson 把 JSON 变对象；toJson 把对象变 JSON，D 把读取输入写成了 toJson。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 97,
      "answer": "D"
    },
    "wrongExplanation": "记方向：from 从 JSON 来，to 朝 JSON 去；Reader + 目标类型应联想到 fromJson。"
  },
  {
    "type": "choice",
    "num": 98,
    "stem": "以下选项中不能用于 JSON 数据格式化的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "@JsonbDoubleFormat"
      },
      {
        "key": "B",
        "text": "@JsonbNumberFormat"
      },
      {
        "key": "C",
        "text": "@JsonbDateFormat"
      },
      {
        "key": "D",
        "text": "@JsonbProperty"
      }
    ],
    "id": "c-98-97",
    "answer": "D",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 98,
      "answer": "D"
    },
    "explanation": "按老师题库选 D：JsonbProperty 改 JSON 属性名，不是数值或日期格式。",
    "wrongExplanation": "格式记 NumberFormat、DateFormat；A 的 JsonbDoubleFormat 也不是标准注解，本题单选仍记 D。"
  },
  {
    "type": "choice",
    "num": 99,
    "stem": "以下方法中不属于 JsonbConfig 的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "withLocale(Locale locale)"
      },
      {
        "key": "B",
        "text": "withDateFormat(String dateFormat)"
      },
      {
        "key": "C",
        "text": "withEncoding(String encoding)"
      },
      {
        "key": "D",
        "text": "withPropertyNamingStrategy(PropertyNamingStrategy strategy)"
      }
    ],
    "id": "c-99-98",
    "answer": "B",
    "explanation": "日期格式配置要格式串与 Locale 配对：withDateFormat(format, locale)。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 99,
      "answer": "B"
    },
    "wrongExplanation": "B 只给一个 String，缺少 Locale；不要只看方法名称像不像。"
  },
  {
    "type": "choice",
    "num": 100,
    "stem": "JSF 的编程模型是（　）。",
    "options": [
      {
        "key": "A",
        "text": "软件三层架构模型"
      },
      {
        "key": "B",
        "text": "MVC 架构模型"
      },
      {
        "key": "C",
        "text": "AJAX 架构模型"
      },
      {
        "key": "D",
        "text": "事件响应模型"
      }
    ],
    "id": "c-100-99",
    "answer": "B",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 100,
      "answer": "B"
    },
    "explanation": "按老师答案记 MVC：Model 模型、View 视图、Controller 控制器。",
    "wrongExplanation": "JSF 也有组件、事件驱动特征，但本题架构模型单选 MVC。"
  },
  {
    "type": "choice",
    "num": 101,
    "stem": "以下选项中不是 JSF 事件类型的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "动作事件"
      },
      {
        "key": "B",
        "text": "即时事件"
      },
      {
        "key": "C",
        "text": "应用请求事件"
      },
      {
        "key": "D",
        "text": "值改变事件"
      },
      {
        "key": "E",
        "text": "阶段事件"
      }
    ],
    "id": "c-101-100",
    "answer": "B",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 101,
      "answer": "B"
    },
    "explanation": "immediate 是组件处理时机相关属性，不是一个叫“即时事件”的事件类型。",
    "wrongExplanation": "动作、值改变、阶段等是事件概念；别把 immediate 属性翻译成新事件。"
  },
  {
    "type": "choice",
    "num": 102,
    "stem": "如下（　）是 JSF 需要在 Web 站点的 web.xml 中配置的一个核心控制器。",
    "options": [
      {
        "key": "A",
        "text": "DispatcherServlet"
      },
      {
        "key": "B",
        "text": "FacesServlet"
      },
      {
        "key": "C",
        "text": "JsfServlet"
      },
      {
        "key": "D",
        "text": "JavaxServlet"
      }
    ],
    "id": "c-102-101",
    "answer": "B",
    "explanation": "JSF 的前端控制器叫 FacesServlet，Faces 对应 JSF。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 102,
      "answer": "B"
    },
    "wrongExplanation": "DispatcherServlet 属于 Spring MVC，不是 JSF 的核心控制器。"
  },
  {
    "type": "choice",
    "num": 103,
    "stem": "JSF 开发，推荐使用的视图是（　）。",
    "options": [
      {
        "key": "A",
        "text": "html"
      },
      {
        "key": "B",
        "text": "JSP"
      },
      {
        "key": "C",
        "text": "xhtml"
      },
      {
        "key": "D",
        "text": "xml"
      }
    ],
    "id": "c-103-102",
    "answer": "C",
    "explanation": "JSF 视图记 Facelets，常用 .xhtml 文件。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 103,
      "answer": "C"
    },
    "wrongExplanation": "JSP 是较早的页面技术，本题推荐视图要选 xhtml。"
  },
  {
    "type": "choice",
    "num": 104,
    "stem": "在 JSF 项目中配置项目状态，以下选项不可以的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "Development"
      },
      {
        "key": "B",
        "text": "Deployment"
      },
      {
        "key": "C",
        "text": "UnitTest"
      },
      {
        "key": "D",
        "text": "SystemTest"
      },
      {
        "key": "E",
        "text": "Production"
      }
    ],
    "id": "c-104-103",
    "answer": "D",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 104,
      "answer": "D"
    },
    "explanation": "按老师题库固定记 D：SystemTest。此题只按给定答案记忆，不作为 ProjectStage 枚举规则。",
    "wrongExplanation": "规范中的 ProjectStage 实际包含 SystemTest，不含 Deployment；这里保留老师 D 判分，避免混成技术结论。"
  },
  {
    "type": "choice",
    "num": 105,
    "stem": "以下对 HTML 4 与 XHTML 区别的描述中不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "XHTML 中的标签必须成对匹配，HTML 有些标签不需要"
      },
      {
        "key": "B",
        "text": "XHTML 中，所有的元素必须正确地嵌套，HTML 对不嵌套的标签可以容错解释"
      },
      {
        "key": "C",
        "text": "XHTML 语法严谨，几乎所有的浏览器都支持，如手机浏览器。HTML 4 很多浏览器支持性不好"
      },
      {
        "key": "D",
        "text": "XHTML 与 XML 一样，可以按自己的需要扩展，HTML 不允许自行扩展"
      },
      {
        "key": "E",
        "text": "HTML 标签不区分大小写，XHTML 所有标签都必须小写"
      }
    ],
    "id": "c-105-104",
    "answer": "C",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 105,
      "answer": "C"
    },
    "explanation": "XHTML 强调 XML 式严谨语法，但不能据此说 HTML 4 浏览器支持很差，所以选 C。",
    "wrongExplanation": "严谨程度与浏览器支持度是两件事，不要从“严格”推成“支持更广”。"
  },
  {
    "type": "choice",
    "num": 106,
    "stem": "以下选项中不属于 JSF HTML 标签库中控件的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "<h:inputText>"
      },
      {
        "key": "B",
        "text": "<h:submit>"
      },
      {
        "key": "C",
        "text": "<h:commandButton>"
      },
      {
        "key": "D",
        "text": "<h:outputText>"
      },
      {
        "key": "E",
        "text": "<h:form>"
      }
    ],
    "id": "c-106-105",
    "answer": "B",
    "explanation": "JSF 提交按钮是 h:commandButton，没有这里的 h:submit。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 106,
      "answer": "B"
    },
    "wrongExplanation": "普通 HTML 有 input type=\"submit\"，不能直接拼成 JSF 标签 h:submit。"
  },
  {
    "type": "choice",
    "num": 107,
    "stem": "关于 Managed Bean 的描述中不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "Managed Bean 是普通 Java 类，可以使用 @ManagedBean 来显示声明它"
      },
      {
        "key": "B",
        "text": "Managed Bean 是 Web 容器的托管对象"
      },
      {
        "key": "C",
        "text": "Managed Bean 可以是静态内部类"
      },
      {
        "key": "D",
        "text": "Managed Bean 必须要有一个无参构造函数"
      }
    ],
    "id": "c-107-106",
    "answer": "C",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 107,
      "answer": "C"
    },
    "explanation": "按题库旧版 Faces Managed Bean 规则记 C：不能用静态内部类充当这里的 Bean。",
    "wrongExplanation": "这里考旧 @ManagedBean 模型，不要直接套用其他容器、现代 CDI 或普通 Java 类规则。"
  },
  {
    "type": "choice",
    "num": 108,
    "stem": "以下选项中不属于 Managed Bean 组件生命期的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "NoneScoped"
      },
      {
        "key": "B",
        "text": "RequestScoped"
      },
      {
        "key": "C",
        "text": "Singleton"
      },
      {
        "key": "D",
        "text": "ViewScoped"
      },
      {
        "key": "E",
        "text": "SessionScoped"
      },
      {
        "key": "F",
        "text": "ApplicationScoped"
      }
    ],
    "id": "c-108-107",
    "answer": "C",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 108,
      "answer": "C"
    },
    "explanation": "旧版 Faces 作用域记 None、Request、View、Session、Application；本题排除 Singleton。",
    "wrongExplanation": "Singleton 是别的组件模型里常见的名称，不是本题列举的旧 Faces 作用域。"
  },
  {
    "type": "choice",
    "num": 109,
    "stem": "关于 JSF 表达式的描述中不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "JSF 表达式使用 #{表达式} 格式"
      },
      {
        "key": "B",
        "text": "通过 JSF 表达式可以调用 MBean 的属性"
      },
      {
        "key": "C",
        "text": "通过 JSF 表达式可以调用 request 域对象中的属性数据"
      },
      {
        "key": "D",
        "text": "通过 JSF 表达式可以调用 MBean 的方法"
      }
    ],
    "id": "c-109-108",
    "answer": "C",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 109,
      "answer": "C"
    },
    "explanation": "按老师题库固定选 C；其余重点记 #{...} 可访问 Bean 属性、调用方法。",
    "wrongExplanation": "不能据此认定 EL 无法读取 requestScope；技术上可以，本题只按老师给定 C 记忆。"
  },
  {
    "type": "choice",
    "num": 110,
    "stem": "关于 FacesContext 的描述中不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "FacesContext 实例代表了 JSF 目前的执行环境对象"
      },
      {
        "key": "B",
        "text": "通过 FacesContext，可以调用 MBean 的属性"
      },
      {
        "key": "C",
        "text": "FacesContext 对象是单例模式，多用户共享同一个 FacesContext 实例"
      },
      {
        "key": "D",
        "text": "通过 FacesContext，可以调用 request 域对象"
      }
    ],
    "id": "c-110-109",
    "answer": "C",
    "explanation": "FacesContext 对应当前 JSF 请求的处理环境，不是所有用户共享一个实例。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 110,
      "answer": "C"
    },
    "wrongExplanation": "Context 字样不一定等于 application 全局对象，先看它对应请求还是应用。"
  },
  {
    "type": "choice",
    "num": 111,
    "stem": "使用 Connection 的（　）方法可以创建 PreparedStatement 接口对象。",
    "options": [
      {
        "key": "A",
        "text": "createPrepareStatement()"
      },
      {
        "key": "B",
        "text": "prepareStatement()"
      },
      {
        "key": "C",
        "text": "createPreparedStatement()"
      },
      {
        "key": "D",
        "text": "preparedStatement()"
      }
    ],
    "id": "c-111-110",
    "answer": "B",
    "explanation": "Connection.prepareStatement(sql) 创建 PreparedStatement。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 111,
      "answer": "B"
    },
    "wrongExplanation": "拼写是 prepareStatement，prepare 不带 d；类型名 PreparedStatement 才带 d。"
  },
  {
    "type": "choice",
    "num": 112,
    "stem": "如下关于 Statement 接口操作中描述错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "Statement 的 executeQuery() 方法返回一个结果集"
      },
      {
        "key": "B",
        "text": "Statement 的 executeUpdate() 方法返回是否更新成功的 boolean 值"
      },
      {
        "key": "C",
        "text": "Statement 的 execute() 方法返回 boolean 值，表示是否返回结果集"
      },
      {
        "key": "D",
        "text": "Statement 的 executeUpdate() 方法返回值是 int 类型，指操作影响的记录数"
      }
    ],
    "id": "c-112-111",
    "answer": "B",
    "explanation": "executeQuery 返回 ResultSet；executeUpdate 返回 int；execute 返回 boolean。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 112,
      "answer": "B"
    },
    "wrongExplanation": "executeUpdate 的 int 表示影响行数，不是成功与否的 boolean。"
  },
  {
    "type": "choice",
    "num": 113,
    "stem": "如下关于 ResultSet 接口描述错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "ResultSet 是查询结果集对象，如果 JDBC 执行查询语句没有查询到数据，那么 ResultSet 将会是 null 值"
      },
      {
        "key": "B",
        "text": "判断 ResultSet 是否存在查询结果集，可以调用它的 next() 方法"
      },
      {
        "key": "C",
        "text": "如果 Connection 对象关闭，那么 ResultSet 也无法使用"
      },
      {
        "key": "D",
        "text": "调用 Statement 的 executeQuery() 方法返回 ResultSet"
      }
    ],
    "id": "c-113-112",
    "answer": "A",
    "explanation": "没查到行是空 ResultSet，不是 null；用 next() 判断有没有下一行。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 113,
      "answer": "A"
    },
    "wrongExplanation": "结果集对象存在与结果集有数据是两件事，读取字段前先 next。"
  },
  {
    "type": "choice",
    "num": 114,
    "stem": "JDBC 执行 SQL 语句 \"SELECT name, rank, serialNo FROM employee\"，得到 rs 的第一列数据的代码是（　）。",
    "options": [
      {
        "key": "A",
        "text": "rs.getString(0);"
      },
      {
        "key": "B",
        "text": "rs.getString(\"name\");"
      },
      {
        "key": "C",
        "text": "rs.getString(1);"
      },
      {
        "key": "D",
        "text": "rs.getString(\"ename\");"
      }
    ],
    "id": "c-114-113",
    "answer": "C",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 114,
      "answer": "C"
    },
    "explanation": "按老师题库选 C：JDBC 列下标从 1 开始，所以第一列是 getString(1)。",
    "wrongExplanation": "B 用列名 name 实际也能取第一列；本题按老师单选 C，别误记列名访问无效。"
  },
  {
    "type": "choice",
    "num": 115,
    "stem": "JDBC 可以执行的 SQL 语句是（　）。",
    "options": [
      {
        "key": "A",
        "text": "DDL"
      },
      {
        "key": "B",
        "text": "DCL"
      },
      {
        "key": "C",
        "text": "DML"
      },
      {
        "key": "D",
        "text": "DQL"
      }
    ],
    "id": "c-115-114",
    "answer": "D",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 115,
      "answer": "D"
    },
    "explanation": "按老师题库固定记 D：DQL 是查询语言，联想 SELECT。",
    "wrongExplanation": "JDBC 实际可执行多类受数据库支持的 SQL，不限 DQL；这里只保留老师单选答案。"
  },
  {
    "type": "judge",
    "num": 1,
    "stem": "Jakarta EL 表达式，使用 ${…} 与 #{…} 都可以，解析效果相同。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-1-115",
    "answer": "错",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 3,
      "recordedAnswer": "对",
      "previousAnswer": "错"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 1,
      "answer": "错"
    },
    "explanation": "${...} 常用于立即求值，#{...} 常用于延迟求值，处理时机与使用环境有关，所以不能笼统说完全相同。",
    "wrongExplanation": "外形相似不代表求值语义始终相同；本题记“相同”是错。"
  },
  {
    "type": "judge",
    "num": 2,
    "stem": "如果不使用隐式对象，${user.uname} 会默认从 request 对象去查找。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-2-116",
    "answer": "错",
    "explanation": "不写作用域时，依次查 page → request → session → application。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 4,
      "recordedAnswer": "错",
      "previousAnswer": "错"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 2,
      "answer": "错"
    },
    "wrongExplanation": "默认先从 page 找，不是直接从 request 起步。"
  },
  {
    "type": "judge",
    "num": 3,
    "stem": "在 Jakarta EL 表达式中，可以直接调用 bean 对象的所有公用方法。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-3-117",
    "answer": "对",
    "explanation": "EL 可以调用 Bean 的 public 方法，调用时仍要满足名称、参数和可访问性等条件。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 5,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 3,
      "answer": "对"
    },
    "wrongExplanation": "不要把 EL 限定成“只能读属性”；它也支持合法的方法调用。"
  },
  {
    "type": "judge",
    "num": 4,
    "stem": "在 Jakarta EL 表达式中，可以直接进行逻辑运算和关系运算。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-4-118",
    "answer": "对",
    "explanation": "EL 不只取值，还能做关系比较和逻辑运算，例如 gt、eq、and、or。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 4,
      "num": 6,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 4,
      "answer": "对"
    },
    "wrongExplanation": "比较与逻辑运算本来就是 EL 的功能，不必全部搬到 Java 脚本里。"
  },
  {
    "type": "judge",
    "num": 5,
    "stem": "<c:out> 标签与 <%= 脚本表达式 %> 或 ${el 表达式} 的功能基本一致。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-5-119",
    "answer": "对",
    "explanation": "三者都能把值输出到页面，所以题目说“基本一致”判对。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 7,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 5,
      "answer": "对"
    },
    "wrongExplanation": "基本功能相近，不是所有细节相同；c:out 默认会转义 XML 特殊字符。"
  },
  {
    "type": "judge",
    "num": 6,
    "stem": "使用 <c:set> 标签，可以把指定的值存储到 pageContext 域对象中。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-6-120",
    "answer": "对",
    "explanation": "c:set 默认 scope 是 page，可将指定值保存为 page 作用域属性。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 8,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 6,
      "answer": "对"
    },
    "wrongExplanation": "pageContext 是访问页面作用域的入口；别把页面属性误认为 Java 局部变量。"
  },
  {
    "type": "judge",
    "num": 7,
    "stem": "<c:choose> 中至少要包含一个子标签 <c:when> 和一个 <c:otherwise>。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-7-121",
    "answer": "错",
    "explanation": "choose 要有 when 分支，但 otherwise 是可选兜底，不是必须。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 9,
      "recordedAnswer": "错",
      "previousAnswer": "错"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 7,
      "answer": "错"
    },
    "wrongExplanation": "“至少一个 otherwise”是错误点；没有兜底分支也可以。"
  },
  {
    "type": "judge",
    "num": 8,
    "stem": "<c:import> 导入资源，url 可以是绝对路径也可以是相对路径。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-8-122",
    "answer": "对",
    "explanation": "c:import 的 url 可以指向相对资源，也可以使用绝对 URL。",
    "topic": "JSP与JSTL",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 5,
      "num": 10,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 8,
      "answer": "对"
    },
    "wrongExplanation": "不要把 c:import 与静态 include 的 file 路径规则直接混为一谈。"
  },
  {
    "type": "judge",
    "num": 9,
    "stem": "过滤器都是单例模式，即 Servlet 容器会自动创建一个唯一的过滤器对象。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-9-123",
    "answer": "对",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 5,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 9,
      "answer": "对"
    },
    "explanation": "按老师题库判对：同一应用中，一个过滤器声明通常由容器创建一个实例供请求复用。",
    "wrongExplanation": "不是每次请求 new 一个；也不是全服务器所有应用、所有声明共用唯一一个实例。"
  },
  {
    "type": "judge",
    "num": 10,
    "stem": "过滤器用于处理 HTTP 的请求信息，HTTP 的回应信息不会做过滤处理。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-10-124",
    "answer": "错",
    "explanation": "过滤器既能处理请求，也能在 chain.doFilter 前后处理响应相关逻辑。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 7,
      "num": 6,
      "recordedAnswer": "错",
      "previousAnswer": "错"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 10,
      "answer": "错"
    },
    "wrongExplanation": "Filter 不只拦进入的请求；使用响应包装器等方式也能处理返回内容。"
  },
  {
    "type": "judge",
    "num": 11,
    "stem": "自定义监听器，默认都是单例对象。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-11-125",
    "answer": "对",
    "explanation": "按老师题库判对：默认由容器管理的同一监听器注册实例会在应用中复用。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 6,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 11,
      "answer": "对"
    },
    "wrongExplanation": "这里不是说整个 JVM、所有应用、所有注册共享同一个全局对象。"
  },
  {
    "type": "judge",
    "num": 12,
    "stem": "@WebListener 与 web.xml 中配置 <listener> 都可以声明监听器。",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-12-126",
    "answer": "对",
    "explanation": "声明监听器两条路：@WebListener 注解，或 web.xml 的 listener 配置。",
    "topic": "会话、过滤器与监听器",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 8,
      "num": 7,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 12,
      "answer": "对"
    },
    "wrongExplanation": "注解和 XML 都能注册，不是只能二选一中的某一种语法才有效。"
  },
  {
    "type": "judge",
    "num": 13,
    "stem": "实体文件上传时，文件名使用 <input type=\"text\" name=\"fname\"/> 同时上传，在 Servlet 中，可以使用 request.getParameter() 直接接收文件名。（　）",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-13-127",
    "answer": "对",
    "explanation": "fname 是额外的文本表单项；正确配置 multipart 处理后，可以用 getParameter(\"fname\") 读取。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 9,
      "num": 4,
      "recordedAnswer": "错",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 13,
      "answer": "对"
    },
    "wrongExplanation": "题目读的是文本框里的文件名，不是从文件部件提取真实上传文件名；后者可用 Part.getSubmittedFileName。"
  },
  {
    "type": "judge",
    "num": 14,
    "stem": "使用 Applet 也可以发送客户端的异步请求给 Web 服务器。（　）",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-14-128",
    "answer": "对",
    "explanation": "按题库的历史技术背景，Applet 可以发送异步请求，所以判对。",
    "topic": "文件上传与AJAX",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 10,
      "num": 8,
      "recordedAnswer": "对",
      "previousAnswer": "对"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 14,
      "answer": "对"
    },
    "wrongExplanation": "这是历史知识，不是现代浏览器开发建议；Applet 现已淘汰。"
  },
  {
    "type": "judge",
    "num": 15,
    "stem": "参见如下代码，Servlet 的 doGet() 方法的入参 request、response 对象，与 AsyncContext 中获取的 request2、response2 对象是完全不同的对象。\nprotected void doGet(HttpServletRequest request,\nHttpServletResponse response)\nthrows ServletException, IOException {\nAsyncContext ac = request.startAsync();\nServletRequest  request2  = ac.getRequest();\nServletResponse response2 = ac.getResponse();\n}",
    "options": [
      {
        "key": "对",
        "text": "正确"
      },
      {
        "key": "错",
        "text": "错误"
      }
    ],
    "id": "j-15-129",
    "answer": "错",
    "explanation": "无参 startAsync() 使用原始请求和响应，图中不能断言取到的是完全不同的对象。",
    "topic": "异步IO与WebSocket",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 11,
      "num": 9,
      "recordedAnswer": "错",
      "previousAnswer": "错"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 15,
      "answer": "错"
    },
    "wrongExplanation": "不要把“进入异步”理解成自动复制 request、response；带包装参数的重载需另外区分。"
  },
  {
    "type": "fill",
    "num": 1,
    "stem": "Jakarta EE 10 中的 Servlet 版本是______，对应的 Web 服务器应该选择______。",
    "options": [],
    "id": "f-1-130",
    "answer": "6.0　Tomcat 10.1",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 1,
      "recordedAnswer": "Servlet 6.0；Tomcat 10.1",
      "previousAnswer": "Servlet 6.0；Tomcat 10.1"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 1,
      "answer": "6.0　Tomcat 10.1"
    },
    "explanation": "版本配对：EE 10 → Servlet 6.0 → Tomcat 10.1。",
    "wrongExplanation": "两个空一起背，Servlet 填 6.0，Tomcat 要写 10.1，不是 10.0。"
  },
  {
    "type": "fill",
    "num": 2,
    "stem": "Jakarta EE 的全称是 Jakarta ______，即 Jakarta 企业版。",
    "options": [],
    "id": "f-2-131",
    "answer": "Enterprise Edition",
    "explanation": "EE = Enterprise Edition，意思是企业版。",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 2,
      "recordedAnswer": "Jakarta Enterprise Edition（Jakarta 企业版）",
      "previousAnswer": "Enterprise Edition"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 2,
      "answer": "Enterprise Edition"
    },
    "wrongExplanation": "Enterprise 是企业，Edition 是版本；不是 Standard Edition。"
  },
  {
    "type": "fill",
    "num": 3,
    "stem": "Jakarta EE 与 Java SE 项目的主要区别是：Java SE 采用 C/S 模式，程序运行在客户端；而 Jakarta EE 采用 B/S 模式，程序运行在______。",
    "options": [],
    "id": "f-3-132",
    "answer": "服务器（服务端）",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 3,
      "recordedAnswer": "服务器",
      "previousAnswer": "服务器端"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 3,
      "answer": "服务器（服务端）"
    },
    "explanation": "按本题 B/S 场景，Java Web 后端程序运行在服务器，由浏览器访问。",
    "wrongExplanation": "浏览器是客户端入口，不等于 Servlet、JSP 在客户端执行。"
  },
  {
    "type": "fill",
    "num": 4,
    "stem": "Jakarta EE 文档应该从网站______下载，Tomcat 应该从网站______下载。",
    "options": [],
    "id": "f-4-133",
    "answer": "jakarta.ee　tomcat.apache.org",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 4,
      "recordedAnswer": "（图片未作答，题号前打了“×”）",
      "previousAnswer": "jakarta.ee；tomcat.apache.org"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 4,
      "answer": "jakarta.ee　tomcat.apache.org"
    },
    "explanation": "规范找 jakarta.ee，Tomcat 找 tomcat.apache.org，分别记“规范站”和“服务器站”。",
    "wrongExplanation": "两个地址不要交换，也不要把 Jakarta 文档站写成 Tomcat 下载站。"
  },
  {
    "type": "fill",
    "num": 5,
    "stem": "Jakarta Web 应用应该部署在 Tomcat 的______目录下。",
    "options": [],
    "id": "f-5-134",
    "answer": "webapps",
    "explanation": "webapps：Web applications 的联想，默认部署应用的目录。",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 5,
      "recordedAnswer": "webapps",
      "previousAnswer": "webapps"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 5,
      "answer": "webapps"
    },
    "wrongExplanation": "发布找 webapps；work 保存工作文件，不是默认发布目录。"
  },
  {
    "type": "fill",
    "num": 6,
    "stem": "JSP 页面被访问时会自动翻译成 *.java 文件，这些文件会放在 Tomcat 的______目录下。",
    "options": [],
    "id": "f-6-135",
    "answer": "work",
    "explanation": "work 保存 JSP 翻译、编译等运行工作产物。",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 6,
      "recordedAnswer": "work",
      "previousAnswer": "work"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 6,
      "answer": "work"
    },
    "wrongExplanation": "JSP 生成的 java 文件找 work，不是应用发布目录 webapps。"
  },
  {
    "type": "fill",
    "num": 7,
    "stem": "HTTP 访问 Tomcat 下的 Web 应用，默认使用的端口是______。",
    "options": [],
    "id": "f-7-136",
    "answer": "8080",
    "explanation": "Tomcat 默认 HTTP 端口记 8080。",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 7,
      "recordedAnswer": "8080",
      "previousAnswer": "8080"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 7,
      "answer": "8080"
    },
    "wrongExplanation": "80 是 HTTP 常见默认端口，但本题问 Tomcat 的默认配置，要写 8080。"
  },
  {
    "type": "fill",
    "num": 8,
    "stem": "Jakarta EE 10 核心架构图，体现的最重要的思想是______与______的关系。",
    "options": [],
    "id": "f-8-137",
    "answer": "客户端　服务器",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 8,
      "recordedAnswer": "组件；容器",
      "previousAnswer": "组件；容器（待课件核对）"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 8,
      "answer": "客户端　服务器"
    },
    "explanation": "架构图先分两端：客户端发请求，服务器处理并返回响应。",
    "wrongExplanation": "本题两空是客户端与服务器，不是把所有分层名都填进去。"
  },
  {
    "type": "fill",
    "num": 9,
    "stem": "JSP 页面的运行结果是______。",
    "options": [],
    "id": "f-9-138",
    "answer": "HTML 页面（浏览器可识别的网页）",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 9,
      "recordedAnswer": "HTML 页面",
      "previousAnswer": "HTML页面/发送给客户端的响应内容"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 9,
      "answer": "HTML 页面（浏览器可识别的网页）"
    },
    "explanation": "JSP 在服务器执行，结果通常是浏览器能识别的 HTML 页面。",
    "wrongExplanation": "发给浏览器的是生成的内容，不是需要浏览器运行的 JSP 或 Java 源码。"
  },
  {
    "type": "fill",
    "num": 10,
    "stem": "Jakarta EE 10 最主要的开发架构是______架构与______架构。",
    "options": [],
    "id": "f-10-139",
    "answer": "Servlet 控制器　JSP 视图",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 10,
      "recordedAnswer": "B/S；MVC",
      "previousAnswer": "MVC；三层（待课件核对）"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 10,
      "answer": "Servlet 控制器　JSP 视图"
    },
    "explanation": "按老师原答案顺序记：Servlet 控制器，JSP 视图。",
    "wrongExplanation": "Servlet 管流程，JSP 管展示；两个空别颠倒，也别用其他架构术语替换老师答案。"
  },
  {
    "type": "fill",
    "num": 11,
    "stem": "HTTP 是无状态、面向连接的，它底层基于传输层的______协议。",
    "options": [],
    "id": "f-11-140",
    "answer": "TCP",
    "explanation": "按本题传统 HTTP/1.1、HTTP/2 语境记 TCP。",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 11,
      "recordedAnswer": "TCP",
      "previousAnswer": "TCP"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 11,
      "answer": "TCP"
    },
    "wrongExplanation": "这里不要填 IP 或 UDP；HTTP/3 使用 QUIC，不要把本题概括成所有 HTTP 版本都必须 TCP。"
  },
  {
    "type": "fill",
    "num": 12,
    "stem": "JSP 的本质是特殊的 Servlet，它与 Servlet 的定位不同，Servlet 的定位是______，而 JSP 的定位是______。",
    "options": [],
    "id": "f-12-141",
    "answer": "逻辑控制（控制器）　页面显示（视图）",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 12,
      "recordedAnswer": "控制器；视图",
      "previousAnswer": "控制器/请求处理；视图/页面展示"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 12,
      "answer": "逻辑控制（控制器）　页面显示（视图）"
    },
    "explanation": "Servlet 做逻辑控制，JSP 做页面显示，记“控流程、显页面”。",
    "wrongExplanation": "两者都能输出内容，但设计分工不同；按老师顺序先控制器，后视图。"
  },
  {
    "type": "fill",
    "num": 13,
    "stem": "Jakarta EE 是 ______ 的产品。",
    "options": [],
    "id": "f-13-142",
    "answer": "Oracle（原 Sun 公司）",
    "topic": "综合架构",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 1,
      "num": 13,
      "recordedAnswer": "Eclipse 基金会",
      "previousAnswer": "无单一公司答案；由Eclipse Foundation社区治理"
    },
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 13,
      "answer": "Oracle（原 Sun 公司）"
    },
    "explanation": "按老师题库历史口径记：Oracle（原 Sun 公司）。",
    "wrongExplanation": "这是课程给定答案；现代 Jakarta EE 由 Eclipse Foundation 体系推动，不能把历史口径当当前归属结论。"
  },
  {
    "id": "c-textbook-3-8",
    "type": "choice",
    "num": 116,
    "stem": "下面关于 request 对象的说法，错误的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "request 对象是 ServletRequest 的一个实例"
      },
      {
        "key": "B",
        "text": "当客户端请求一个 JSP 网页时，JSP 引擎会将客户端的请求信息包装在一个 request 对象中"
      },
      {
        "key": "C",
        "text": "在 Servlet 中用 request.setAttribute() 存储的数据，在 JSP 页面只能用 request.getAttribute() 读取"
      },
      {
        "key": "D",
        "text": "request.getParameter() 方法返回指定参数的值"
      }
    ],
    "answer": "C",
    "topic": "JSP与JavaBean",
    "textbookVariant": true,
    "explanation": "课本变式：request 属性不只可用 getAttribute，还可用 EL 的 requestScope 读取，所以选 C。",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 8,
      "recordedAnswer": "A",
      "previousAnswer": "C"
    },
    "wrongExplanation": "它与原第 25 题的 C 选项不同；该题不在最新老师答案文档中，保留为单独的变式参考题。"
  }
];
