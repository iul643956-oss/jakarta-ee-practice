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
    }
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
    "explanation": "与EE 10的Servlet 6.0对应的是Tomcat 10.1；Tomcat 10.0对应Servlet 5.0，Tomcat 9仍使用javax.servlet。不要把“10”和“10.1”混为一谈。",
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
    }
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
    "explanation": "work主要保存运行过程中生成的工作文件，如JSP翻译/编译产物；默认部署目录是webapps。",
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
    }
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
    "explanation": "HTTP、SOAP、POP3均在应用层；SOAP是应用层消息协议/框架，常承载于HTTP。TCP属传输层，IP属网络层。",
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
    }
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
    "explanation": "POST表单通常由HttpServlet.doPost处理；HttpServlet是类，不是接口。表单也可采用GET，此时由doGet处理。",
    "topic": "Servlet基础",
    "reviewNote": "文档 D 有误，应为 B：doPost 是 HttpServlet 的方法，ServletRequest 没有 doPost。表单采用 GET 时由 doGet 处理。",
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
    }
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
    "explanation": "加载类→实例化→init→service处理请求→destroy。init不是每个请求都执行。",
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
    }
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
    "explanation": "应用根目录下WEB-INF/classes再按包名建立org/javathink目录。",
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
    }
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
    "explanation": "一个Servlet实例通常并发处理多个请求，不默认串行；不要把用户数据存进共享实例字段。",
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
    }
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
    }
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
    "explanation": "初始化参数属性叫initParams，不叫params。name、asyncSupported、urlPatterns、loadOnStartup、value均存在。",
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
    }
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
    "explanation": "单值用getInitParameter(name)，枚举名称用getInitParameterNames()；没有getInitParameters()。",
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
    }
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
    "explanation": "请求对象提供输入流/Reader；响应对象提供输出流/Writer。",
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
    }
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
    "explanation": "getCookies()属于HttpServletRequest；发送Cookie用response.addCookie(cookie)。",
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
    }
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
    "explanation": "web.xml位于WEB-INF目录下；现代应用可按需要使用注解，不必总有web.xml。",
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
    }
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
    }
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
    "explanation": "ServletException通常由应用代码按需创建抛出，不是容器为每次请求自动提供的生命周期对象；容器也可能自行创建异常。",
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
    }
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
    }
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
    "explanation": "include指令在JSP翻译阶段合并文件源码；jsp:include在请求时包含目标执行结果。",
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
    }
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
    "explanation": "Bean的scope有page、request、session、application，没有response。",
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
    }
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
    "explanation": "page指令配置页面属性，如import、contentType、errorPage。",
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
    }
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
    }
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
    }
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
    "explanation": "value与param不能同时指定。name标识Bean，property标识属性。",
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
    }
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
    "explanation": "out是当前JSP页面的JspWriter，不是application范围的共享对象。",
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
    }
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
    "explanation": "request只能读取请求输入；输出由response或JSP的out负责。",
    "topic": "JSP与JavaBean",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 25,
      "answer": "C"
    }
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
    "explanation": "jsp:include在请求时执行目标并包含输出。include指令也可嵌入JSP源码，但属于静态包含。",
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
    }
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
    "explanation": "引入标签库用taglib指令，不能用page指令。题目讨论的是传统TLD和标签处理器方式。",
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
    }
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
    "explanation": "JSP声明中的变量成为生成Servlet的成员变量，不是_jspService局部变量。方法定义不能一概用“以分号结尾”概括。",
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
    }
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
    }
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
    "explanation": "标准动作没有jsp:Javabean。",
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
    }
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
    "explanation": "写法：`<%@ page import=\"java.io.*\" %>`。",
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
    }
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
    "explanation": "普通页设置errorPage指向错误页；错误页设置isErrorPage=\"true\"。",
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
    }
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
    "explanation": "JSP隐藏注释是`<%-- ... --%>`，不会发送到浏览器；HTML注释仍会出现在响应源码。",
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
    }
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
    "explanation": "include指令在翻译阶段包含资源。不要与请求阶段的jsp:include混淆。",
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
    }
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
    "explanation": "response.sendRedirect(\"login.jsp\")。",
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
    }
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
    "explanation": "jsp:useBean默认scope是page。",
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
    }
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
    }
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
    "explanation": "浏览器收到服务端处理后的HTML等结果，不执行JSP源码。",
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
    }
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
    "explanation": "服务器执行JSP并生成响应，页面展示由浏览器完成。普通静态Web服务器也不一定具备B、D的容器功能。",
    "topic": "JSP与JSTL",
    "reviewNote": "按题意选 C：“展示/渲染”由浏览器完成，JSP 的执行仍由服务器容器负责。",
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
    }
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
    "explanation": "传统分类中JavaScript为解释型脚本语言；现代引擎也会JIT编译。HTML是标记语言，JSP翻译编译为Servlet。",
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
    }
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
    "explanation": "`${sessionScope.user.pwd}`明确从会话域取user。实际系统不应把明文密码用于页面展示。",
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
    }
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
    "explanation": "EL有pageContext、pageScope、header、cookie等，没有名为page的EL隐式对象。",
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
    }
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
    "explanation": "fmt是国际化/格式化标签库常用前缀，不属于核心库；choose、if、otherwise属于核心库。",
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
    }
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
    "explanation": "JSTL有核心、格式化、SQL、XML和函数等库，没有通用HTML标签库。",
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
    }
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
    "explanation": "图中含description、tlib-version、short-name、uri，是TLD标签库描述内容。",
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
    }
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
    "explanation": "c:forEach用items指定集合；没有value属性。",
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
    }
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
    "explanation": "常用可迭代对象有Collection、Map、数组、Iterator、Enumeration等；单个DOM Node不属于其标准items类型。",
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
    }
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
    "explanation": "c:out有value、default、escapeXml，没有var；默认escapeXml为true。",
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
    }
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
    }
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
    "explanation": "ServletContext只覆盖一个应用在一个JVM中的上下文，不能直接承担跨集群节点总计数。A准确说法是应用初始化时创建，未必等同Tomcat启动时。",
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
    }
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
    "explanation": "Cookie通常保存于各客户端，不能直接作为不同用户间的共享存储；文件、数据库、ServletContext可用于共享。",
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
    }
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
    "explanation": "session.isNew()判断客户端是否尚未加入/确认该会话；并非简单比较服务器时钟。",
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
    }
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
    "explanation": "单应用、单JVM的演示计数用application。并发时需原子操作；持久化或集群统计用数据库/共享存储。",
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
    }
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
    "explanation": "HttpSession位于jakarta.servlet.http。",
    "topic": "会话、过滤器与监听器",
    "reviewNote": "补正 C 选项的包名；正确答案仍为 B：jakarta.servlet.http。",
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
    }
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
    "explanation": "Web应用关闭时上下文销毁；一个应用通常每JVM一个ServletContext。",
    "topic": "会话、过滤器与监听器",
    "reviewNote": "补齐原题缺失的 D 选项；正确答案仍为 C。",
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
    }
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
    "explanation": "应用主动创建要发送的Cookie；容器也会解析收到的Cookie并可产生会话Cookie，因此“Cookie绝不由容器创建”不准确。page指向生成的JSP Servlet实例。",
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
    }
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
    "explanation": "上下文在应用初始化时已存在，非首次请求Servlet时才创建。若Servlet已预加载，首次访问时ServletConfig也早已存在。",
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
    }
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
    "explanation": "设置MaxAge为0再发回；还需匹配原Cookie的name、path和domain。-1表示会话Cookie，不表示立即删除。",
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
    }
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
    "explanation": "过滤器实现jakarta.servlet.Filter。",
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
    }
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
    "explanation": "Filter的生命周期/处理方法是init、doFilter、destroy；service属于Servlet。严格说构造函数也不是Filter接口方法。",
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
    }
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
    "explanation": "FilterConfig有getFilterName，不是getFilter。",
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
    }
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
    "explanation": "chain.doFilter(request,response)将控制权交给后续过滤器或目标资源。",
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
    }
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
    "explanation": "标准事件覆盖上下文、请求、会话等，没有通用Cookie事件监听器。",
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
    }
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
    "explanation": "应用域属性增删改触发ServletContextAttributeListener。",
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
    }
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
    "explanation": "用HttpSessionListener统计活跃会话数。活跃会话数不严格等于真人在线数，关标签页也不保证立即结束会话。",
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
    }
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
    "explanation": "ServletRequestListener监听请求创建/销毁；统计页面访问要过滤静态资源等，不能把每个请求都当一次页面访问。",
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
    }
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
    "explanation": "ServletContextListener.contextInitialized用于应用启动初始化；不是每次请求都加载。",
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
    }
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
    "explanation": "enctype应为multipart/form-data。",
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
    }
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
    "explanation": "form负责客户端提交；服务器接收解析可用Part或上传库。老上传库与jakarta命名空间的兼容性要单独检查。",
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
    }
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
    "explanation": "Part可getSize、getInputStream、write，没有getWriter。",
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
    }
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
    "explanation": "readyState有0、1、2、3、4共5种状态。",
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
    }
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
    }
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
    "explanation": "CSS不负责发异步请求，但可参与AJAX页面展示。XML也不是现代AJAX的必需项，可以传JSON或文本。",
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
    }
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
    "explanation": "传统jQuery AJAX封装XMLHttpRequest；个别传输方式如JSONP另论。",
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
    }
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
    }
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
    "explanation": "XMLHttpRequest没有getJson方法。解析JSON可用responseType=\"json\"或JSON.parse。",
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
    }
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
    "explanation": "没有标准jQuery静态方法$.send；$.ajax、$.get、$.post、$.getJSON均可发送请求。",
    "topic": "文件上传与AJAX",
    "reviewNote": "补齐 A 选项 $.ajax({…})；不存在标准 $.send 方法，答案仍为 D。",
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
    }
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
    "explanation": "AsyncContext表示Servlet异步处理上下文。",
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
    }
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
    "explanation": "对请求实例调用request.startAsync()。A若仅表示“ServletRequest接口声明了此方法”也成立，但不能把它当静态方法调用。",
    "topic": "异步IO与WebSocket",
    "reviewNote": "保留 B：对 request 实例调用 startAsync。A 按字面像静态调用；若只是说该方法声明在 ServletRequest 上，则措辞有歧义。",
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
    }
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
    "explanation": "complete明确完成异步操作并提交/关闭响应。未处理的错误或超时在容器处理完成后也可能结束响应；response本身没有close()。",
    "topic": "异步IO与WebSocket",
    "reviewNote": "保留 A。新文档少了旧题的超时选项，不视为新考点；complete 明确完成异步处理，未处理异常/超时也可能最终关闭响应。",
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
    }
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
    }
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
    "explanation": "AsyncListener有onStartAsync、onComplete、onTimeout、onError，没有onStopAsync。",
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
    }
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
    "explanation": "Servlet非阻塞读写要求异步处理已启动或连接处于升级处理等规定场景，普通同步请求不能随意设置非阻塞监听器。",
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
    }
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
    "explanation": "ReadListener有onDataAvailable、onAllDataRead、onError。",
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
    }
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
    }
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
    "explanation": "WebSocket不是普通Socket API的同一规范；其线协议由IETF规定，浏览器API与Jakarta服务端API分别定义。“HTML5技术”常用来泛称相关Web技术。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 86,
      "answer": "D"
    }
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
    }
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
    "explanation": "默认通常为每个连接创建端点实例，不是所有用户共用一个单例；自定义配置可改变实例策略。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 88,
      "answer": "C"
    }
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
    "explanation": "JS WebSocket事件有open、message、error、close，没有ready。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 89,
      "answer": "D"
    }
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
    "explanation": "HTTP/2典型特性为二进制分帧、多路复用、头部压缩、协议层服务器推送。非阻塞IO是实现方式，不是HTTP/2专属协议特性。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 90,
      "answer": "B"
    }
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
    }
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
    }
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
    "explanation": "push可能涉及资源处理与调度，不能保证对其他代码速度没有任何影响；newPushBuilder也可能返回null。",
    "topic": "异步IO与WebSocket",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 93,
      "answer": "D"
    }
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
    "explanation": "jakarta.json.Json属于JSON-P，主要构建/解析JSON结构，不直接提供JSON-B式自动POJO绑定；手工映射当然可以转换，不能绝对说JSON-P不能转换Java对象。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 94,
      "answer": "C"
    }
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
    "explanation": "Jackson不是JSON-B/JSON-P的必需依赖；javax.json 1.1.4与jakarta.json 2.1的包名不兼容，不能替代Jakarta JSON-P提供者。还需相容的实现，如Yasson及JSON-P提供者。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 95,
      "answer": "D"
    }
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
    }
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
    "explanation": "Reader是输入方向，用fromJson；序列化输出用toJson，输出目标可为Writer等。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 97,
      "answer": "D"
    }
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
    }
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
    "explanation": "日期格式方法需要两个参数：withDateFormat(String, Locale)，不存在题中的单参数签名。",
    "topic": "JSON-B与JSON-P",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 99,
      "answer": "B"
    }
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
    }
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
    }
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
    "explanation": "FacesServlet是Faces的核心Servlet控制器。DispatcherServlet属于Spring MVC。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 102,
      "answer": "B"
    }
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
    "explanation": "推荐Facelets视图，通常使用.xhtml扩展名。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 103,
      "answer": "C"
    }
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
    }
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
    }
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
    "explanation": "常用提交按钮标签是h:commandButton，没有标准h:submit。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 106,
      "answer": "B"
    }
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
    }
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
    }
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
    }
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
    "explanation": "FacesContext与当前请求处理相关，不是所有用户共享的单例；通常由getCurrentInstance取得当前实例。",
    "topic": "JSF",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 110,
      "answer": "C"
    }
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
    "explanation": "conn.prepareStatement(sql)，注意prepare与prepared的拼写区别。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 111,
      "answer": "B"
    }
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
    "explanation": "executeUpdate返回int更新计数；execute返回boolean表示首个结果是否ResultSet，不是执行成功与否。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 112,
      "answer": "B"
    }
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
    "explanation": "零行查询返回空ResultSet，不是null；rs.next()返回false。读取字段前先next。",
    "topic": "JDBC",
    "teacherAnswer": {
      "document": "Jakarta Web应用开发技术-课后习题整理(2).docx",
      "number": 113,
      "answer": "A"
    }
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
    }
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
    }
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
    "topic": "JSP与JSTL",
    "reviewNote": "按常规 BeanELResolver 支持公用方法调用判“对”；仍受方法可见性、参数匹配和宿主 ELResolver 限制。",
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
    "topic": "JSP与JSTL",
    "reviewNote": "按“基本一致”判对，但 c:out 默认转义 XML 特殊字符，不能把三者视为完全等价。",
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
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
    }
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
    "topic": "会话、过滤器与监听器",
    "reviewNote": "按默认容器管理场景判“对”，限定在同一 Web 应用内；不能理解成跨应用、跨 JVM 共用对象。",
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
    }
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
    "explanation": "",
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
    }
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
    "explanation": "",
    "topic": "文件上传与AJAX",
    "reviewNote": "文档补答“错”不适用于已配置 multipart 处理的现代 Servlet。题目传的是普通文本字段 fname，getParameter 可读取；上传文件自身的文件名用 Part.getSubmittedFileName。",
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
    }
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
    "explanation": "",
    "topic": "文件上传与AJAX",
    "reviewNote": "保留历史语境下“对”；Applet 已被现代浏览器淘汰，不适用于现代项目选型。",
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
    }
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
    "explanation": "",
    "topic": "异步IO与WebSocket",
    "reviewNote": "代码使用无参 startAsync，AsyncContext 持有原始请求与响应对象，故“完全不同”应判错。",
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
    }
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
    }
  },
  {
    "type": "fill",
    "num": 2,
    "stem": "Jakarta EE 的全称是 Jakarta ______，即 Jakarta 企业版。",
    "options": [],
    "id": "f-2-131",
    "answer": "Enterprise Edition",
    "explanation": "",
    "topic": "综合架构",
    "reviewNote": "两份题干填空长度不同，但均考查 EE = Enterprise Edition，不重复新增。",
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
    }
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
    }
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
    }
  },
  {
    "type": "fill",
    "num": 5,
    "stem": "Jakarta Web 应用应该部署在 Tomcat 的______目录下。",
    "options": [],
    "id": "f-5-134",
    "answer": "webapps",
    "explanation": "",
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
    }
  },
  {
    "type": "fill",
    "num": 6,
    "stem": "JSP 页面被访问时会自动翻译成 *.java 文件，这些文件会放在 Tomcat 的______目录下。",
    "options": [],
    "id": "f-6-135",
    "answer": "work",
    "explanation": "",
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
    }
  },
  {
    "type": "fill",
    "num": 7,
    "stem": "HTTP 访问 Tomcat 下的 Web 应用，默认使用的端口是______。",
    "options": [],
    "id": "f-7-136",
    "answer": "8080",
    "explanation": "",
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
    }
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
    }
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
    }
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
    }
  },
  {
    "type": "fill",
    "num": 11,
    "stem": "HTTP 是无状态、面向连接的，它底层基于传输层的______协议。",
    "options": [],
    "id": "f-11-140",
    "answer": "TCP",
    "explanation": "",
    "topic": "综合架构",
    "reviewNote": "按本课程 HTTP/1.1 语境填 TCP；HTTP/3 使用 QUIC，不能将题干推广到所有 HTTP 版本。",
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
    }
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
    }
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
    }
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
    "explanation": "A 成立：HttpServletRequest 继承 ServletRequest。C 的“只能”错误，JSP 还可用 ${requestScope.name} 或 ${name} 获取属性。因此按本题完整选项应选 C，不能照录文档中的 A。本题与旧第 25 题 C 选项不同，保留为课本变式。",
    "textbook": {
      "document": "JakartaWeb应用开发技术_习题分类整理.docx",
      "chapter": 3,
      "num": 8,
      "recordedAnswer": "A",
      "previousAnswer": "C"
    }
  }
];
