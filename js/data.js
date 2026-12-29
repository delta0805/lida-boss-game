// 《李总，按您说的办了》完整游戏数据表（严格对齐 Mini-GDD v2.0）
(function (root) {
  'use strict';

  const FLOOR_THRESHOLDS = [
    {
      level: 1,
      minTurnover: 0,
      defaultName: '李大集团筹备处',
      img: 'assets/floor1.jpg',
      upgradeLine: ''
    },
    {
      level: 2,
      minTurnover: 32,
      defaultName: '李大商务中心',
      img: 'assets/floor2.jpg',
      upgradeLine: '小李子：「报告，咱们现在能从地面进公司了。」'
    },
    {
      level: 3,
      minTurnover: 72,
      defaultName: '李大产业园',
      img: 'assets/floor3.jpg',
      upgradeLine: '李二：「园区有了。园呢？」'
    },
    {
      level: 4,
      minTurnover: 150,
      defaultName: '李大国际大厦',
      img: 'assets/floor4.jpg',
      upgradeLine: '李三：「这落地窗，适合拍破产那场。」'
    },
    {
      level: 5,
      minTurnover: 214,
      defaultName: '李大集团环球总部',
      img: 'assets/floor5.jpg',
      upgradeLine: '小李子：「报告，脸边那颗金星星是独立通电的，一个月电费三千。」\n李二：「连雕像都是抱胸站着等我按肩？」'
    }
  ];

  const EMPLOYEES = {
    li2: {
      id: 'li2',
      name: '李二',
      cardTitle: '李二·牛马',
      role: '首席牛马兼御用按摩师',
      img: 'assets/li2.jpg',
      color: '#2A6F97',
      greenBonus: 2,
      greenEgo: 1,
      defaultQuips: [
        '李二：「今天脖子还僵吗？喝不完的奶茶先放我这儿。」',
        '李二：「晚饭我顺路买了，不辣不油不吃面。」'
      ],
      k02Quip: '李二：「先问一句，今天哪边酸？我带枪去，筋膜枪。」'
    },
    li3: {
      id: 'li3',
      name: '李三',
      cardTitle: '李三·编剧',
      role: '商务部兼野生短剧编剧',
      img: 'assets/li3.jpg',
      color: '#7B4FA3',
      greenBonus: 1,
      greenEgo: 2,
      defaultQuips: [
        '李三：「这事儿按两倍速拍，每十秒一个反转，李总您肯定爱看。」'
      ],
      k02Quip: '李三：「这场戏等李总按完肩再拍，不差这十分钟。」'
    },
    li4: {
      id: 'li4',
      name: '小李子',
      cardTitle: '王小李子·实习',
      strikePrefix: '王',
      displayTail: '小李子·实习',
      role: '硬改姓求转正编外实习生',
      img: 'assets/li4.jpg',
      color: '#D48C00',
      greenBonus: 0,
      greenEgo: 3,
      firstIntro: '小李子：「报告李总，您说公司都是自家人。我已连夜改名叫小李子。」',
      defaultQuips: [],
      k02Quip: '小李子：「报告，肩颈项目优先级高于全部客户。」'
    }
  };

  const RETALIATIONS = {
    li2: {
      empId: 'li2',
      title: '李二反杀｜左右肩分开收费',
      lines: [
        '李二把老板椅转过来，椅背上挂了一张手写价目表。',
        '李二：「左边免费。右边开家庭会员。」',
        '李大指了指左边：「那先按左边。」',
        '李二把价目表翻了一面：「免费体验刚结束。」'
      ],
      highlight: '自家按摩师开始按左右肩分别收费。',
      ego: 3
    },
    li3: {
      empId: 'li3',
      title: '李三反杀｜第十一集，老板急了',
      lines: [
        '李三把老板刚才打回重做的画面投上公司外墙，正好停在红章落下前一帧。',
        '李三：「想知道李总下一秒有多急？先看三十秒广告。」',
        '广告刚冒出一帧，李大抄起红章把屏幕砸穿。',
        '李三：「好，这条留着当预告。」'
      ],
      highlight: '本人发火的视频被剪成了付费短剧。',
      ego: 3
    },
    li4: {
      empId: 'li4',
      title: '小李子反杀｜全部重新办理',
      lines: [
        '小李子推来一车作废文件，最上面是一张崭新的入职申请表。',
        '小李子：「您刚才说全部重做。麻烦您重新申请一下董事长。」',
        '申请表第一栏写着：是否服从领导安排。'
      ],
      highlight: '当了半天董事长，被要求重新应聘。',
      ego: 3
    }
  };

  const BELLS = [
    {
      id: 'B01',
      name: '捏捏斜方肌',
      shortEmp: '李二',
      empId: 'li2',
      category: 'massage',
      cost: 12,
      ego: 12,
      useMassageArt: true,
      title: '老板铃｜往左一点',
      lines: [
        '李大：「李二，过来捏捏斜方肌。」',
        '李二放下手里的活站到椅后：「轻了？我加一档。——痛痛痛！——行，退半档。」',
        '李大：「左边一点。再左一点。」',
        '李二：「再往左就按到空气了。」',
        '李大：「那就按空气，手别停。」'
      ],
      ledgerNote: '加急项目超时，退回 12 万服务费。',
      highlight: '花十二万，让李二给空气按了两下。'
    },
    {
      id: 'B02',
      name: '上筋膜枪',
      shortEmp: '李二',
      empId: 'li2',
      category: 'massage',
      cost: 22,
      ego: 22,
      useMassageArt: true,
      title: '老板铃｜拿那个会响的来',
      lines: [
        '李大：「手劲不够，拿那个会响的来。」',
        '李二掏出浅蓝色筋膜枪开到二档，桌上的公章震得自己往合同上跳。',
        '小李子掐着秒表：「报告，您刚才批准了十七份合同。」',
        '李二：「别动，刚找到那块硬的。」'
      ],
      ledgerNote: '其中一份是会议室续租十年定金，扣 22 万。',
      highlight: '按了十五秒肩膀，顺手续了十年房租。'
    },
    {
      id: 'B03',
      name: '替我看广告',
      shortEmp: '小李子',
      empId: 'li4',
      category: 'drama',
      cost: 14,
      ego: 14,
      useMassageArt: false,
      propKey: 'blenders',
      title: '老板铃｜替我看广告',
      lines: [
        '李大：「这三十秒短剧广告你替我看，能播了叫我。」',
        '小李子端正坐在小板凳上盯完广告，旁边突然摞起六个大纸箱。',
        '小李子：「报告李总，广告看完了。里面推荐的东西也全部买齐了。」',
        '六台破壁机在桌底同时亮灯。'
      ],
      ledgerNote: '公司采购广告同款破壁机，花掉 14 万。',
      highlight: '为跳过三十秒广告，买了六台破壁机。'
    },
    {
      id: 'B04',
      name: '现场演一集',
      shortEmp: '全体',
      empId: 'li3',
      category: 'drama',
      cost: 20,
      ego: 20,
      useMassageArt: false,
      propKey: 'dramaSet',
      title: '老板铃｜你们三个接着演',
      lines: [
        '李大：「太土了……下一集呢？怎么又要付九块九！你们三个接着演。」',
        '李三扯下桌布披在李二身上，小李子抱着亲子鉴定跪在打印机旁。',
        '李三：「三年之期已到！恭迎龙王归位！」',
        '李二举着筋膜枪：「龙王能先把这边按完吗？」',
        '小李子翻到下一页：「报告，下面有吻戏。我申请转正后再参与。」'
      ],
      ledgerNote: '剧组盒饭、桌布干洗、小李子精神损失费，合计 20 万。',
      highlight: '为省九块九，花二十万拍了部短剧。'
    }
  ];

  // 全部 11 单完整剧本数据
  const ORDERS = [
    // ================= E01 =================
    {
      id: 'E01',
      index: 1,
      base: 12,
      isGold: false,
      tag: '加急 · 短剧催稿',
      title: '今晚必须交片',
      propKey: 'elevator',
      brief: [
        '「短剧第 80 集今晚必须交。」',
        '「女主角是咱们保洁，她困在电梯里了。」'
      ],
      routes: {
        li2: {
          preview: '撬门救人',
          result: [
            '李二卷起袖子撬开电梯门，保洁出来先把考勤卡拍在桌上。',
            '李二：「门撬开了。她说加班费得按女主角算。」'
          ],
          green: {
            preview: '按片酬算',
            feedback: ['李二：「她刚查完行情。咱俩加起来没她一场哭戏贵。」'],
            flagKey: 'G01',
            flagVal: 'salary',
            sign: '女主角加班费结算处',
            highlight: '同意保洁按短剧女主角算加班费。'
          },
          red: {
            preview: '换个女主',
            feedback: ['李二：「我戴假发替她演完了。甲方问女主为什么有胡茬。」'],
            highlight: '逼着李二戴假发替演短剧女主角。'
          },
          yellow: {
            preview: '私下补偿',
            feedback: [
              '李二：「片子交了，她同意片酬下回再谈。」',
              '李大：「这单做完，换我给你按一次。」'
            ],
            pieQuote: '这单做完，换我给你按一次。'
          }
        },
        li3: {
          preview: '就地开拍',
          result: [
            '李三把手机架在电梯按钮上，镜头直怼门缝。',
            '李三：「不救了！第 80 集就拍她出不出得来，九块九解锁！」'
          ],
          green: {
            preview: '付费开门',
            feedback: ['李三：「观众付完钱了。电梯门开了两厘米，留给下集。」'],
            flagKey: 'G01',
            flagVal: 'paywall',
            sign: '付费解锁事业部',
            highlight: '把困电梯的保洁拍成九块九付费开门短剧。'
          },
          red: {
            preview: '反转身份',
            feedback: ['李三：「改拍爽文反转了！门一开，保洁竟是首富亲妈，当场买下电梯。」'],
            flagKey: 'E01_MOTHER',
            flagVal: true,
            highlight: '随手让李三把保洁编成首富亲妈。'
          },
          yellow: {
            preview: '先播再说',
            feedback: [
              '李三：「全集免费放了，观众在评论区替她报了警。」',
              '李大：「以后你拍的短剧，全集不插广告。」'
            ],
            pieQuote: '以后你拍的短剧，全集不插广告。'
          }
        },
        li4: {
          preview: '按时交付',
          result: [
            '小李子在交付清单上认真打勾，窗外缓缓落下一根吊车大钩。',
            '小李子：「报告，第 80 集已交付。我把电梯整个交给甲方了。」'
          ],
          green: {
            preview: '整梯签收',
            feedback: ['小李子：「甲方已签收。对方询问女主角要不要单独开发票。」'],
            flagKey: 'G01',
            flagVal: 'elevator',
            sign: '电梯整体交付中心',
            highlight: '把困着保洁的整部电梯打包交给了甲方。'
          },
          red: {
            preview: '退回重寄',
            feedback: ['小李子：「已改寄视频。电梯原路退回，走的到付。」'],
            highlight: '让甲方把一整部电梯走到付退回公司。'
          },
          yellow: {
            preview: '补齐手续',
            feedback: [
              '小李子：「已补拍开门镜头，甲方同意只收视频。」',
              '李大：「公司有钱以后，给你配一部专用电梯。」'
            ],
            pieQuote: '公司有钱以后，给你配一部专用电梯。'
          }
        }
      }
    },

    // ================= E02 =================
    {
      id: 'E02',
      index: 2,
      base: 24,
      isGold: true,
      goldTitle: '董事长肩颈优先',
      goldPreview: '肩颈优先',
      goldSign: '董事长肩颈优先厅',
      tag: '大单 · 五百万首款',
      title: '五百万和斜方肌',
      propKey: 'contractSpy',
      bellIntro: '李二把一只黄铜服务铃放到李大手边：「有事按铃，别喊。」',
      brief: [
        '「五百万合同，今天先收首款。隔壁派了个商业间谍偷录。」',
        '李大揉了揉后颈：「李二，我这边有点僵。」'
      ],
      routes: {
        li2: {
          preview: '先签合同',
          result: [
            '李二笔尖已经碰到合同，听见喊声反手把笔塞给甲方，抄起筋膜枪冲过来。',
            '李二：「你先自己签着。我按完这边就回来。」'
          ],
          green: {
            preview: '照常签约',
            feedback: ['李二：「合同签了。间谍完整录走了十二分钟筋膜枪嗡嗡声。」'],
            flagKey: 'G02',
            flagVal: 'gun',
            sign: '商业录音研究所',
            highlight: '让间谍偷录了十二分钟给李总按肩的筋膜枪声。'
          },
          red: {
            preview: '两边兼顾',
            feedback: ['李二抱着合同冲回来：「你趴着。我垫你背上签。」'],
            highlight: '让李二把五百万合同垫在自己背上签完。'
          },
          gold: {
            preview: '肩颈优先',
            feedback: ['李二：「记下了。以后签约前，先确认李总肩膀舒不舒服。」'],
            flagKey: 'K02',
            flagVal: 'priority',
            sign: '董事长肩颈优先厅',
            highlight: '签发金色制度：全公司签约前先确认李总肩颈。'
          }
        },
        li3: {
          preview: '反向套话',
          result: [
            '李三顺手递给间谍一张演员通告单。',
            '李三：「你演潜伏三年的赘婿，听见筋膜枪响就跪。」李二刚开一档，间谍已跪好。'
          ],
          green: {
            preview: '原版送回',
            feedback: ['李三：「对方公司收到录音，正在全员练习整齐下跪。」'],
            flagKey: 'G02',
            flagVal: 'spyDrama',
            sign: '商业录音研究所',
            highlight: '把商业间谍骗进短剧片场演赘婿下跪。'
          },
          red: {
            preview: '重录密报',
            feedback: ['李三：「让他重念了一遍。现在录音里他亲口承认自己是间谍。」'],
            highlight: '逼着商业间谍在录音里自曝身份。'
          },
          gold: {
            preview: '肩颈优先',
            feedback: ['李三：「行！以后全公司每集开机前，先给李总捏十分钟。」'],
            flagKey: 'K02',
            flagVal: 'priority',
            sign: '董事长肩颈优先厅',
            highlight: '签发金色制度：开机前先给李总捏肩十分钟。'
          }
        },
        li4: {
          preview: '保护机密',
          result: [
            '小李子把合同锁进保险柜，又收走间谍手机塞进李大的按摩靠垫。',
            '小李子：「报告，商业机密已隔离。目前对方只能听见您的背。」'
          ],
          green: {
            preview: '继续监听',
            feedback: ['小李子：「同行听完录音初步判断，李总右肩比左肩硬。」'],
            flagKey: 'G02',
            flagVal: 'back',
            sign: '商业录音研究所',
            highlight: '让竞争对手通过录音分析出李总右肩更硬。'
          },
          red: {
            preview: '彻底隔音',
            feedback: ['小李子：「已把手机锁进保险柜。合同和手机现在可以单独谈。」'],
            highlight: '把商业间谍的手机和合同锁进同一个保险柜。'
          },
          gold: {
            preview: '肩颈优先',
            feedback: ['小李子：「报告，肩颈舒适度已正式列入公司最高机密。」'],
            flagKey: 'K02',
            flagVal: 'priority',
            sign: '董事长肩颈优先厅',
            highlight: '将董事长肩颈舒适度列为公司最高机密。'
          }
        }
      }
    },

    // ================= E03 =================
    {
      id: 'E03',
      index: 3,
      base: 16,
      isGold: false,
      tag: '日常 · 门面整顿',
      title: '提高客户门槛',
      propKey: 'threshold',
      brief: [
        '李大：「什么人都往公司跑。」',
        '「把客户门槛给我抬高一点。」'
      ],
      routes: {
        li2: {
          preview: '筛选客户',
          result: [
            '李二连夜改完预约规矩，把手机屏幕递过来。',
            '李二：「先交五万意向金才能面谈。第一个交钱的是来催咱们还钱的。」'
          ],
          green: {
            preview: '照收押金',
            feedback: ['李二：「他又交了五万，说今天必须见到你。」'],
            flagKey: 'G03',
            flagVal: 'deposit',
            sign: '五万起约洽谈室',
            highlight: '向来催债的人收了十万预约面谈费。'
          },
          red: {
            preview: '先验资产',
            feedback: ['李二：「改查银行流水了。他顺手把咱们的欠条发了过来。」'],
            highlight: '核验客户资产反被甩回自家欠条。'
          },
          yellow: {
            preview: '先见再谈',
            feedback: [
              '李二：「钱退了，人也见了，他说明天还来。」',
              '李大：「年底我给你配一辆上下班的车。」'
            ],
            pieQuote: '年底我给你配一辆上下班的车。'
          }
        },
        li3: {
          preview: '豪门资格',
          result: [
            '李三搬出一摞亲子鉴定申请表摆在公司门口。',
            '李三：「普通客户预约。失散十八年的真千金直接进。」'
          ],
          green: {
            preview: '开放认亲',
            feedback: ['李三：「今天来了七位真千金，都连夜改姓李了。」'],
            flagKey: 'G03',
            flagVal: 'heiress',
            sign: '豪门亲属接待处',
            highlight: '门口摆亲子鉴定，一天招来七位改姓李的真千金。'
          },
          red: {
            preview: '身份复核',
            feedback: ['李三：「改查出生证明。七个人现在都坚称自己是抱错的。」'],
            highlight: '让七位客户在公司门口互证抱错身世。'
          },
          yellow: {
            preview: '先签演员',
            feedback: [
              '李三：「七位都签了，下部戏的豪门家族凑齐了。」',
              '李大：「下一部短剧让你演男一号。」'
            ],
            pieQuote: '下一部短剧让你演男一号。'
          }
        },
        li4: {
          preview: '现场施工',
          result: [
            '一袋水泥，一把卷尺。小李子从门框最上方探出个脑袋。',
            '小李子：「报告李总，门槛已提高到一米八。目前只有我能进。」'
          ],
          green: {
            preview: '保留高度',
            feedback: ['小李子：「门口已开展梯子租赁业务，半小时八十。」'],
            flagKey: 'G03',
            flagVal: 'wall',
            sign: '高端客户登楼处',
            highlight: '批准把公司门槛砌到一米八，门口靠租梯子创收。'
          },
          red: {
            preview: '降低门槛',
            feedback: ['小李子：「已降低一米八。现在门口有个坑。」'],
            highlight: '打回一米八水泥门槛，结果门口挖出一个大坑。'
          },
          yellow: {
            preview: '先开侧门',
            feedback: [
              '小李子：「已拆除门槛，水泥留着给您砌花坛。」',
              '李大：「好好干，下个月给你转正。」'
            ],
            pieQuote: '好好干，下个月给你转正。'
          }
        }
      }
    },

    // ================= E04 =================
    {
      id: 'E04',
      index: 4,
      base: 18,
      isGold: false,
      tag: '设备 · 职场纪律',
      title: '让打印机写检讨',
      propKey: 'printer',
      brief: [
        '打印机吐出半张合同，冒出一缕灰烟。',
        '李大：「这个月卡纸八回了，让它自己写份检讨。」'
      ],
      routes: {
        li2: {
          preview: '修好再说',
          result: [
            '李二三两下拆机修好，顺手打出一张检讨书。',
            '李二：「机器修好了。检讨我替它写的，它文化程度有限。」'
          ],
          green: {
            preview: '存为模板',
            feedback: ['李二：「完了，检讨不小心存进公司合同模板里了。」'],
            flagKey: 'G04',
            flagVal: 'template',
            sign: '自动道歉办公室',
            highlight: '把打印机检讨书误存为集团标准合同模板。'
          },
          red: {
            preview: '机器自述',
            feedback: ['李二：「让它自己写了。它连续打印了一整页救命。」'],
            highlight: '逼着打印机亲手打印出一整页「救命」。'
          },
          yellow: {
            preview: '换机补偿',
            feedback: [
              '李二：「合同重打了，打印机还能再撑几天。」',
              '李大：「下个月给你换台新打印机。」'
            ],
            pieQuote: '下个月给你换台新打印机。'
          }
        },
        li3: {
          preview: '公开道歉',
          result: [
            '打印机连吐三张纸，李三在旁边配起旁白。',
            '李三：「第一张道歉，第二张爆料，第三张宣布退出办公圈。」'
          ],
          green: {
            preview: '全网公布',
            feedback: ['李三：「道歉声明上热搜了！甲方在评论区问自己排第几条。」'],
            flagKey: 'G04',
            flagVal: 'scandal',
            sign: '自动道歉办公室',
            highlight: '靠打印机公开道歉声明冲上全网热搜。'
          },
          red: {
            preview: '撤回声明',
            feedback: ['李三：「它又发了一份声明，称上一份并非本人意愿。」'],
            highlight: '打印机发完道歉声明又发声明否认。'
          },
          yellow: {
            preview: '安排升职',
            feedback: [
              '李三：「声明撤了，评论区以为它要复出。」',
              '李大：「明年让你当公司的公关总监。」'
            ],
            pieQuote: '明年让你当公司的公关总监。'
          }
        },
        li4: {
          preview: '落实责任',
          result: [
            '小李子郑重地把公司红章按在打印机出纸口。',
            '小李子：「报告，它不会签字。我给它盖了公司的章。」'
          ],
          green: {
            preview: '授予权限',
            feedback: ['小李子：「公章已固定在出纸口，以后每张吐出来的纸都有法律效力。」'],
            flagKey: 'G04',
            flagVal: 'seal',
            sign: '自动道歉办公室',
            highlight: '将集团公章固定在打印机出纸口自动生效。'
          },
          red: {
            preview: '撤销公章',
            feedback: ['小李子：「已改按手印。它滚了一整张黑纸出来。」'],
            highlight: '让打印机改按手印，收获一整张纯黑废纸。'
          },
          yellow: {
            preview: '交接权限',
            feedback: [
              '小李子：「公章已收回，打印机目前由我看管。」',
              '李大：「以后公司的公章交给你保管。」'
            ],
            pieQuote: '以后公司的公章交给你保管。'
          }
        }
      }
    },

    // ================= E05 (回收 G01) =================
    {
      id: 'E05',
      index: 5,
      base: 22,
      isGold: false,
      recallKey: 'G01',
      tag: '回旋镖 · 第一笔旧账',
      title: '保洁来结账了',
      fallbackTag: '新单 · 极速短剧',
      fallbackTitle: '半天电梯豪门剧',
      propKey: 'billMop',
      recallBriefs: {
        salary: [
          '保洁把结算单拍在桌上：「李总，您批的，加班费按女主角算。」',
          '拖把往地上一杵：「今天不结片酬，我就在这儿拍第 81 集。」'
        ],
        paywall: [
          '保洁把结算单拍在桌上：「我困在里面，你们在外面卖了九万次开门？」',
          '拖把往地上一杵：「今天不结片酬，我就在这儿拍第 81 集。」'
        ],
        elevator: [
          '保洁把结算单拍在桌上：「我连人带电梯出差，差旅费怎么算？」',
          '拖把往地上一杵：「今天不结片酬，我就在这儿拍第 81 集。」'
        ]
      },
      fallbackBrief: [
        '「新客户要拍一部豪门短剧。」',
        '「预算只够租半天电梯。」'
      ],
      recallRoutes: {
        li2: {
          preview: '核对工时',
          result: ['李二翻完考勤表：「她把等电梯的时间，全算进了女主角工时。」'],
          green: {
            preview: '照单支付',
            feedback: ['李二：「钱给了。她问明天还能不能再困一次。」'],
            flagKey: 'G05',
            flagVal: 'recall_li2',
            sign: '女主角片酬仲裁处',
            highlight: '给保洁结清女主角天价片酬，对方预约明天再困一次。'
          },
          red: {
            preview: '删掉候场',
            feedback: ['李二：「删了等电梯时间，她把砸门算成了武打戏片酬。」'],
            highlight: '砍掉保洁候场工时，反被按武打戏补收片酬。'
          },
          yellow: {
            preview: '补个长假',
            feedback: [
              '李二：「片酬结清了，她明天正常来拖地。」',
              '李大：「下个月给你放五天带薪假。」'
            ],
            pieQuote: '下个月给你放五天带薪假。'
          }
        },
        li3: {
          preview: '加拍番外',
          result: ['李三举起手机：「我劝她先拍讨薪这一集。她要求演自己的老板。」'],
          green: {
            preview: '让她当总',
            feedback: ['李三：「她坐上老板椅，第一句台词就是开除编剧。」'],
            flagKey: 'G05',
            flagVal: 'recall_li3',
            sign: '女主角片酬仲裁处',
            highlight: '批准保洁拍番外当老板，当场开除编剧李三。'
          },
          red: {
            preview: '交换角色',
            feedback: ['李三捂着脸：「她演讨薪员工，我演老板。她那巴掌没借位。」'],
            highlight: '保洁演讨薪番外，真巴掌扇醒了李三。'
          },
          yellow: {
            preview: '分给版权',
            feedback: [
              '李三：「她签了番外合同，点名让我演欠钱那个。」',
              '李大：「下一部短剧的版权费分你一半。」'
            ],
            pieQuote: '下一部短剧的版权费分你一半。'
          }
        },
        li4: {
          preview: '逐项结算',
          result: ['小李子推了推工资单：「她有两个岗位，我算了两份工资和两份全勤奖。」'],
          green: {
            preview: '双岗双薪',
            feedback: ['小李子：「她建议再兼任电梯管理员，我已经在算第三份了。」'],
            flagKey: 'G05',
            flagVal: 'recall_li4',
            sign: '女主角片酬仲裁处',
            highlight: '批给保洁三份兼职全勤奖。'
          },
          red: {
            preview: '合并岗位',
            feedback: ['小李子：「已合并为保洁女主角，她申请领取双倍服装补贴。」'],
            highlight: '设立「保洁女主角」新岗位并批双倍服装补贴。'
          },
          yellow: {
            preview: '单独办公',
            feedback: [
              '小李子：「两份工资已结清，她只领了一份盒饭。」',
              '李大：「以后给你配一间独立办公室。」'
            ],
            pieQuote: '以后给你配一间独立办公室。'
          }
        }
      },
      fallbackRoutes: {
        li2: {
          preview: '压缩工期',
          result: ['李二擦汗汇报：「八十集都在电梯里拍完了，演员还没来得及下楼。」'],
          green: {
            preview: '整季交片',
            feedback: ['李二：「甲方收了。演员问片酬能不能在一楼发。」'],
            flagKey: 'G05',
            flagVal: 'fb_li2',
            sign: '电梯影视基地',
            highlight: '在电梯里半天拍完八十集豪门短剧。'
          },
          red: {
            preview: '换景重拍',
            feedback: ['李二：「改在楼梯间拍了。男主爬到三楼就主动认错。」'],
            highlight: '把霸总短剧搬到楼梯间拍，男主爬到三楼先认错。'
          },
          yellow: {
            preview: '补贴通勤',
            feedback: [
              '李二：「演员都送回去了，电梯也还了。」',
              '李大：「以后你的上下班打车费我全包。」'
            ],
            pieQuote: '以后你的上下班打车费我全包。'
          }
        },
        li3: {
          preview: '豪门密室',
          result: ['李三兴奋搓手：「男主女主被困十二年，孩子在六楼出生。」'],
          green: {
            preview: '续拍十二年',
            feedback: ['李三：「观众都在追问孩子姓谁，第二季的钱已经到账了！」'],
            flagKey: 'G05',
            flagVal: 'fb_li3',
            sign: '电梯影视基地',
            highlight: '拍出电梯困十二年神剧并喜提第二季预付款。'
          },
          red: {
            preview: '缩短时间',
            feedback: ['李三：「改困十二分钟。孩子的事交给穿越解释。」'],
            highlight: '把十二年密室剧改成十二分钟顺带强行穿越。'
          },
          yellow: {
            preview: '主演待遇',
            feedback: [
              '李三：「大结局交了，孩子长大以后也演霸总。」',
              '李大：「下部戏给你配一间专属化妆间。」'
            ],
            pieQuote: '下部戏给你配一间专属化妆间。'
          }
        },
        li4: {
          preview: '精确计时',
          result: ['小李子举着秒表：「半天按十二小时算，电梯从凌晨零点开拍，没人来。」'],
          green: {
            preview: '按时验收',
            feedback: ['小李子：「已交付十二小时空电梯监控，甲方正在寻找第一位演员。」'],
            flagKey: 'G05',
            flagVal: 'fb_li4',
            sign: '电梯影视基地',
            highlight: '把十二小时空电梯监控交作豪门短剧成品。'
          },
          red: {
            preview: '重新计时',
            feedback: ['小李子：「已从演员进门开始算。他刚进来就按了开门键。」'],
            highlight: '重拍电梯剧，总计有效戏份八秒钟。'
          },
          yellow: {
            preview: '配发设备',
            feedback: [
              '小李子：「已补拍真人镜头，总计使用电梯八秒。」',
              '李大：「下个月给你买一台新电脑。」'
            ],
            pieQuote: '下个月给你买一台新电脑。'
          }
        }
      }
    },

    // ================= E06 (回收 G02 + 金章) =================
    {
      id: 'E06',
      index: 6,
      base: 24,
      isGold: true,
      goldTitle: '御用按摩全国巡演',
      goldPreview: '全国巡演',
      goldSign: '御用按摩全国巡演',
      recallKey: 'G02',
      tag: '热点 · 全行业偷师',
      title: '全行业都在听李总的背',
      fallbackTag: '商单 · 企业宣传',
      fallbackTitle: '全行业都在听李总的背',
      propKey: 'micGun',
      recallBriefs: {
        gun: [
          '「间谍录音泄露！同行要把筋膜枪嗡嗡声当核心技术买走。」',
          '「对方已经付了定金，要求录清楚点。」'
        ],
        spyDrama: [
          '「同行听完赘婿下跪录音，要重金买咱们的企业培训课。」',
          '「对方已经付了定金，要求录清楚点。」'
        ],
        back: [
          '「同行发布研究报告：李总右肩里藏着商业机密！」',
          '「对方已经付了定金，要求录清楚点。」'
        ]
      },
      fallbackBrief: [
        '「甲方要一段企业宣传音频，要求员工听完就想来上班。」',
        '「预算充足，下午必须交。」'
      ],
      recallRoutes: {
        li2: {
          preview: '重新录制',
          result: [
            '李二：「我重新录了，把你喊疼那两声剪掉了。」',
            '录音播出一阵嗡嗡声，紧接着传出李大的声音：「就是这儿，别停。」'
          ],
          green: {
            preview: '原声发布',
            feedback: ['李二：「甲方非常满意，说明天拿这段当全公司上班铃。」'],
            flagKey: 'G06',
            flagVal: 'alarm',
            sign: '企业有声读物中心',
            highlight: '让甲方拿李总「就是这儿别停」当上班铃。'
          },
          red: {
            preview: '全部消音',
            feedback: ['李二：「你的声音删干净了。现在整段听起来像楼上装修。」'],
            highlight: '把企业宣传片剪成了纯装修电钻白噪音。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['李二翻开全国巡演合同：「李总，我只有两只手啊。」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '签发金色特批：立项「李二御用按摩全国巡演」。'
          }
        },
        li3: {
          preview: '剪成预告',
          result: [
            '李三歪着嘴按下播放键：「商业机密得配身世！先加一句她救过整个集团。」',
            '配音低沉响起：「三年之期已到。她的斜方肌，终于松了。」'
          ],
          green: {
            preview: '全网首播',
            feedback: ['李三：「预告爆火！评论区全在追问筋膜枪开的几档。」'],
            flagKey: 'G06',
            flagVal: 'trailer',
            sign: '企业有声读物中心',
            highlight: '凭《三年之期已到，她的斜方肌终于松了》冲上热榜。'
          },
          red: {
            preview: '再来一版',
            feedback: ['李三：「片名改了，《离婚后，前夫跪求我放松肩膀》。」'],
            highlight: '把企业宣传音频改成了《前夫跪求我放松肩膀》。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['李三：「全国巡演第一站定了：李总家客厅！」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '把御用按摩全国巡演首站定在李总家客厅。'
          }
        },
        li4: {
          preview: '采访设备',
          result: [
            '小李子把话筒严肃地举到浅蓝色筋膜枪前面。',
            '小李子：「它发言四十七分钟，全程没有提到加薪。」'
          ],
          green: {
            preview: '采用原声',
            feedback: ['小李子：「甲方想挖走它，已询问它能否接受外派。」'],
            flagKey: 'G06',
            flagVal: 'device',
            sign: '企业有声读物中心',
            highlight: '采访筋膜枪四十七分钟，差点被甲方高薪挖走。'
          },
          red: {
            preview: '改用人声',
            feedback: ['小李子：「已采访李二。他说想加薪，所以我又换回筋膜枪了。」'],
            highlight: '因为李二提加薪，采访立刻换回了筋膜枪。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['小李子：「巡演路线已排好：每天从左肩巡演到右肩。」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '批准每日从左肩到右肩的全国巡演路线图。'
          }
        }
      },
      fallbackRoutes: {
        li2: {
          preview: '重新录制',
          result: [
            '李二：「录音棚太贵，我拿筋膜枪给你录了段背景音。」',
            '录音播出一阵嗡嗡声，传出李大的声音：「就是这儿，别停。」'
          ],
          green: {
            preview: '原声发布',
            feedback: ['李二：「甲方非常满意，明天拿这段当全公司上班铃。」'],
            flagKey: 'G06',
            flagVal: 'alarm',
            sign: '企业有声读物中心',
            highlight: '用「就是这儿别停」做成甲方上班铃。'
          },
          red: {
            preview: '全部消音',
            feedback: ['李二：「你的声音删干净了。现在整段听起来像装修。」'],
            highlight: '把企业宣传音轨剪成纯装修噪音。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['李二翻开全国巡演合同：「我只有两只手。」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '签发金色特批：立项「御用按摩全国巡演」。'
          }
        },
        li3: {
          preview: '剪成预告',
          result: [
            '李三歪着嘴按下播放键：「企业宣传片嘛，开头先让董事长失踪三年。」',
            '配音响起：「三年之期已到。她的斜方肌，终于松了。」'
          ],
          green: {
            preview: '全网首播',
            feedback: ['李三：「预告爆火！评论区全在追问用的几档。」'],
            flagKey: 'G06',
            flagVal: 'trailer',
            sign: '企业有声读物中心',
            highlight: '靠《她的斜方肌终于松了》预告片火遍全行业。'
          },
          red: {
            preview: '再来一版',
            feedback: ['李三：「片名改了，《离婚后，前夫跪求我放松肩膀》。」'],
            highlight: '把宣传片改名叫《前夫跪求我放松肩膀》。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['李三：「第一站定了，李总家客厅！」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '将御用按摩全国巡演第一站设在客厅。'
          }
        },
        li4: {
          preview: '采访设备',
          result: [
            '小李子把话筒举到筋膜枪前：「报告，我采访了公司工作最久的设备。」',
            '小李子：「它发言四十七分钟，全程没有提到加薪。」'
          ],
          green: {
            preview: '采用原声',
            feedback: ['小李子：「甲方想挖走它，已询问能否接受外派。」'],
            flagKey: 'G06',
            flagVal: 'device',
            sign: '企业有声读物中心',
            highlight: '让筋膜枪代表公司发表四十七分钟零加薪演说。'
          },
          red: {
            preview: '改用人声',
            feedback: ['小李子：「已采访李二，他说想加薪，我又换回设备了。」'],
            highlight: '李二一提加薪就被小李子切回筋膜枪采访。'
          },
          gold: {
            preview: '全国巡演',
            feedback: ['小李子：「巡演路线已排好：每天从左肩到右肩。」'],
            flagKey: 'K06',
            flagVal: 'tour',
            sign: '御用按摩全国巡演',
            highlight: '批准每日从左肩到右肩的全国巡演计划。'
          }
        }
      }
    },

    // ================= E07 (回收 G03) =================
    {
      id: 'E07',
      index: 7,
      base: 26,
      isGold: false,
      recallKey: 'G03',
      tag: '回旋镖 · 门口堵爆了',
      title: '客户堵在门口了',
      fallbackTag: '排面 · 贵宾到访',
      fallbackTitle: '贵宾进门要有排面',
      propKey: 'carpetDoor',
      recallBriefs: {
        deposit: [
          '「交了十万意向金的债主，带着折叠椅来了。」',
          '「他们堵住公司大门，要求李总亲自出来解释。」'
        ],
        heiress: [
          '「七位真千金全到了，每人手里一本户口本。」',
          '「她们堵住公司大门，要求李总亲自出来解释。」'
        ],
        wall: [
          '「客户带着登山绳和头盔，正在翻那一米八的门槛。」',
          '「他们堵住公司大门，要求李总亲自出来解释。」'
        ]
      },
      fallbackBrief: [
        '「一位贵宾马上到公司。」',
        '「甲方叮嘱，进门的时候必须有排面。」'
      ],
      recallRoutes: {
        li2: {
          preview: '先请进来',
          result: ['李二擦汗：「我答应他们今天谁也不用等。现在全坐你办公室了。」'],
          green: {
            preview: '全部接待',
            feedback: ['李二：「都见着你了。现在他们要排队坐你的老板椅。」'],
            flagKey: 'G07',
            flagVal: 'recall_li2',
            sign: '客户投诉现场接待处',
            highlight: '放堵门客户进办公室，大家排队体验老板椅。'
          },
          red: {
            preview: '分批处理',
            feedback: ['李二：「让他们一个个进，他们推选了一个最能骂的当代表。」'],
            highlight: '分批接待投诉户，精准筛出嘴最毒的代表。'
          },
          yellow: {
            preview: '补贴休息',
            feedback: [
              '李二：「人都送走了，老板椅也给你抢回来了。」',
              '李大：「这周末我给你按半小时肩膀。」'
            ],
            pieQuote: '这周末我给你按半小时肩膀。'
          }
        },
        li3: {
          preview: '现场直播',
          result: ['李三举起自拍杆：「刚开播！标题就叫《董事长失联，家属堵门》。」'],
          green: {
            preview: '继续直播',
            feedback: ['李三：「榜一大哥连刷十个火箭，求咱们千万别和解！」'],
            flagKey: 'G07',
            flagVal: 'recall_li3',
            sign: '客户投诉现场接待处',
            highlight: '直播客户堵门维权，榜一大哥刷十个火箭劝别和解。'
          },
          red: {
            preview: '关掉直播',
            feedback: ['李三：「改成付费回放了。投诉人自己买了一份留证。」'],
            highlight: '把客户维权直播改成付费回放卖给投诉人。'
          },
          yellow: {
            preview: '升任导演',
            feedback: [
              '李三：「直播关了，大家约好下周再来拍第二场。」',
              '李大：「明年公司年会让你当总导演。」'
            ],
            pieQuote: '明年公司年会让你当总导演。'
          }
        },
        li4: {
          preview: '疏通门口',
          result: ['小李子拍拍手上的灰：「报告，门口没人了。我把整扇门往后挪了五米。」'],
          green: {
            preview: '保留新门',
            feedback: ['小李子：「报告，大家现在全在门内，完全符合接待要求。」'],
            flagKey: 'G07',
            flagVal: 'recall_li4',
            sign: '客户投诉现场接待处',
            highlight: '为解决堵门，直接把公司大门整体往后挪了五米。'
          },
          red: {
            preview: '恢复原位',
            feedback: ['小李子：「门已归位。投诉的人不肯动，现在夹在中间。」'],
            highlight: '把大门挪回原位，正好把投诉人夹在门框里。'
          },
          yellow: {
            preview: '补办工牌',
            feedback: [
              '小李子：「人和门都已分开，目前通行正常。」',
              '李大：「下个月给你办正式员工工牌。」'
            ],
            pieQuote: '下个月给你办正式员工工牌。'
          }
        }
      },
      fallbackRoutes: {
        li2: {
          preview: '铺好红毯',
          result: ['李二喘气汇报：「红毯只有两米。我在前面铺，小李子在后面卷。」'],
          green: {
            preview: '循环铺毯',
            feedback: ['李二：「贵宾说走了这么久，怎么脚下花纹还在原地。」'],
            flagKey: 'G07',
            flagVal: 'fb_li2',
            sign: '豪门迎宾服务中心',
            highlight: '用两米红毯前铺后卷，让贵宾走出原地踏步感。'
          },
          red: {
            preview: '加长红毯',
            feedback: ['李二：「把桌布接上了。贵宾现在正踩着你中午那块油渍。」'],
            highlight: '把带油渍的桌布接在红毯上迎接贵宾。'
          },
          yellow: {
            preview: '添置家具',
            feedback: [
              '李二：「贵宾进门了，红毯卷回去下次还能用。」',
              '李大：「月底给你买一把能躺平的办公椅。」'
            ],
            pieQuote: '月底给你买一把能躺平的办公椅。'
          }
        },
        li3: {
          preview: '豪门迎宾',
          result: ['李三清了清嗓子：「人一进来，咱仨一起鞠躬喊：恭迎少爷回家！」'],
          green: {
            preview: '齐声迎接',
            feedback: ['李三：「贵宾当场答应了，正在打听祖宅在哪儿。」'],
            flagKey: 'G07',
            flagVal: 'fb_li3',
            sign: '豪门迎宾服务中心',
            highlight: '齐声高喊恭迎少爷回家，贵宾当真开始打听祖宅。'
          },
          red: {
            preview: '换个称呼',
            feedback: ['李三：「改喊爸爸了。他说让咱们公司以后别再联系他。」'],
            highlight: '迎宾口号乱改称呼，把贵宾吓到拉黑公司。'
          },
          yellow: {
            preview: '配个专场',
            feedback: [
              '李三：「迎宾结束了，他临走还叫我一声管家。」',
              '李大：「明年给你办一场个人首映礼。」'
            ],
            pieQuote: '明年给你办一场个人首映礼。'
          }
        },
        li4: {
          preview: '全程陪同',
          result: ['小李子发来定位：「报告，红毯已铺到贵宾家床边。正在等他起床。」'],
          green: {
            preview: '床边等候',
            feedback: ['小李子：「贵宾醒了。他问能不能先穿裤子。」'],
            flagKey: 'G07',
            flagVal: 'fb_li4',
            sign: '豪门迎宾服务中心',
            highlight: '把迎宾红毯一路铺到贵宾床边等对方起床。'
          },
          red: {
            preview: '缩短距离',
            feedback: ['小李子：「已整改，红毯从床边撤到卫生间门口了。」'],
            highlight: '把床边红毯贴心缩短到了卫生间门口。'
          },
          yellow: {
            preview: '正式转正',
            feedback: [
              '小李子：「贵宾已自行穿衣并安全抵达公司。」',
              '李大：「这次接待结束，就给你转正。」'
            ],
            pieQuote: '这次接待结束，就给你转正。'
          }
        }
      }
    },

    // ================= E08 (回收 G04) =================
    {
      id: 'E08',
      index: 8,
      base: 28,
      isGold: false,
      recallKey: 'G04',
      tag: '回旋镖 · 合同炸了',
      title: '合同上签的是谁',
      fallbackTag: '乌龙 · 串单婚书',
      fallbackTitle: '采购合同变成婚书',
      propKey: 'marriageToner',
      recallBriefs: {
        template: [
          '「甲方翻开合同，第一条是：本人深刻认识到了错误。」',
          '「这些合同到底谁签的？把负责人叫出来！」'
        ],
        scandal: [
          '「甲方发现自己的正式合同，被印在道歉声明背面。」',
          '「这些合同到底谁签的？把负责人叫出来！」'
        ],
        seal: [
          '「昨夜打印机自己盖了两百份合同。」',
          '「这些合同到底谁签的？把负责人叫出来！」'
        ]
      },
      fallbackBrief: [
        '「打印机串单了！甲方收到的采购合同是一份婚书。」',
        '甲方打来电话：「这个字，我到底签不签？」'
      ],
      recallRoutes: {
        li2: {
          preview: '逐页核对',
          result: ['李二翻到最后一页叹气：「留的负责人电话，是我私人号码。」'],
          green: {
            preview: '本人负责',
            feedback: ['李二：「行，我接电话。你按铃的时候别嫌占线。」'],
            flagKey: 'G08',
            flagVal: 'recall_li2',
            sign: '硒鼓合同管理中心',
            highlight: '让李二用私人号码一人顶下两百份离谱合同。'
          },
          red: {
            preview: '更换号码',
            feedback: ['李二：「换成打印机售后电话了。对方问这业务保修几年。」'],
            highlight: '把集团签约热线转接给了打印机官方售后。'
          },
          yellow: {
            preview: '免接电话',
            feedback: [
              '李二：「合同重签了，我手机总算消停了。」',
              '李大：「下个月开始，售后电话全交给别人。」'
            ],
            pieQuote: '下个月开始，售后电话全交给别人。'
          }
        },
        li3: {
          preview: '公布真相',
          result: ['李三扛着手机：「我拍了幕后黑手专访。它拒绝露脸，只肯吐纸。」'],
          green: {
            preview: '公开采访',
            feedback: ['李三：「记者问它收没收钱，它当场吐了一张发票。」'],
            flagKey: 'G08',
            flagVal: 'recall_li3',
            sign: '硒鼓合同管理中心',
            highlight: '打印机接受媒体专访，现场吐出发票自证清白。'
          },
          red: {
            preview: '重新录制',
            feedback: ['李三：「给它套了黑头套。观众一眼还是认出了出纸口。」'],
            highlight: '给打印机套头套拍匿名采访仍被认出出纸口。'
          },
          yellow: {
            preview: '分配版权',
            feedback: [
              '李三：「采访撤了，甲方买走了独家录像。」',
              '李大：「这段采访的版权收入全归你。」'
            ],
            pieQuote: '这段采访的版权收入全归你。'
          }
        },
        li4: {
          preview: '追查签字',
          result: ['小李子神情严峻地举起放大镜：「报告，所有合同的签字人都叫硒鼓。」'],
          green: {
            preview: '请它到场',
            feedback: ['小李子：「硒鼓已到会议室。甲方要求它别一直躺着。」'],
            flagKey: 'G08',
            flagVal: 'recall_li4',
            sign: '硒鼓合同管理中心',
            highlight: '查出合同签字人叫硒鼓，并把硒鼓请进会议室。'
          },
          red: {
            preview: '核实身份',
            feedback: ['小李子满脸乌黑回来：「已拆开核验，里面全是黑粉。」'],
            highlight: '下令拆开签约代表硒鼓验明正身，收获一屋黑粉。'
          },
          yellow: {
            preview: '正式录用',
            feedback: [
              '小李子：「已重签合同，硒鼓的名字也划掉了。」',
              '李大：「从明天起，你就是正式员工。」'
            ],
            pieQuote: '从明天起，你就是正式员工。'
          }
        }
      },
      fallbackRoutes: {
        li2: {
          preview: '换回合同',
          result: ['李二擦汗：「婚书撕了。对方坚持把彩礼算成预付款。」'],
          green: {
            preview: '收下彩礼',
            feedback: ['李二：「钱到账了。财务在问婚宴费用走哪个科目。」'],
            flagKey: 'G08',
            flagVal: 'fb_li2',
            sign: '集团婚姻及采购部',
            highlight: '把甲方彩礼当作采购预付款直接入账。'
          },
          red: {
            preview: '退回彩礼',
            feedback: ['李二：「退了。他发来请柬，邀请咱们参加分手宴。」'],
            highlight: '退回甲方彩礼后喜提对方分手宴请柬。'
          },
          yellow: {
            preview: '免签合同',
            feedback: [
              '李二：「婚书换回来了，甲方说以后只签电子版。」',
              '李大：「以后再也不用你替公司签合同。」'
            ],
            pieQuote: '以后再也不用你替公司签合同。'
          }
        },
        li3: {
          preview: '借势官宣',
          result: ['李三眼睛放光：「别撕！霸总强制爱，先婚后采购，肯定爆！」'],
          green: {
            preview: '先婚后爱',
            feedback: ['李三：「第一集签婚书，第二集开撕争打印机抚养权！」'],
            flagKey: 'G08',
            flagVal: 'fb_li3',
            sign: '集团婚姻及采购部',
            highlight: '让集团与甲方先婚后采购，并争夺打印机抚养权。'
          },
          red: {
            preview: '当场离婚',
            feedback: ['李三：「离了！双方唯一共同财产是半盒订书钉。」'],
            highlight: '和甲方当场走完离婚流程，分割半盒订书钉。'
          },
          yellow: {
            preview: '买下剧本',
            feedback: [
              '李三：「婚书卖给剧组了，这回真有人愿意演。」',
              '李大：「下一部剧的编剧费给你翻倍。」'
            ],
            pieQuote: '下一部剧的编剧费给你翻倍。'
          }
        },
        li4: {
          preview: '核对双方',
          result: ['小李子认真核对表格：「报告，新郎是甲方。新娘栏填的是整家公司。」'],
          green: {
            preview: '集团出嫁',
            feedback: ['小李子：「已统计陪嫁：桌椅十套，李二一名。」'],
            flagKey: 'G08',
            flagVal: 'fb_li4',
            sign: '集团婚姻及采购部',
            highlight: '同意整家公司出嫁，并将李二列为陪嫁清单。'
          },
          red: {
            preview: '修改新娘',
            feedback: ['小李子：「已改成采购部门。请问部门需要穿婚纱吗？」'],
            highlight: '批准由采购部门代为出嫁。'
          },
          yellow: {
            preview: '承诺转正',
            feedback: [
              '小李子：「采购关系已恢复，双方均为未婚。」',
              '李大：「这个月结束之前，一定给你转正。」'
            ],
            pieQuote: '这个月结束之前，一定给你转正。'
          }
        }
      }
    },

    // ================= E09 (逐人饼债追讨 + 无饼震惊 + 金章) =================
    {
      id: 'E09',
      index: 9,
      base: 30,
      isGold: true,
      goldTitle: '老板承诺兑付制',
      goldPreview: '说话算数',
      goldSign: '承诺到期自动兑付',
      isPieAudit: true,
      tag: '算账 · 原话录音',
      title: '老板原话录音',
      propKey: 'pieReceipt',
      briefHasDebt: [
        '「三个员工把办公室门关上了，每人兜里都揣着东西。」',
        '「今天想先听谁放录音？」'
      ],
      briefNoDebt: [
        '小李子翻遍纪要：「报告李总，您从来没画过饼。」',
        '李二放活：「那我加班图什么？」李三横举手机：「别动，得拍下来！」'
      ],
      routes: {
        li2: {
          hasDebt: {
            preview: '带着录音',
            getResult: (debt) => {
              if (debt && debt.quote.indexOf('换我给你按一次') >= 0) {
                return [
                  '李二摸出录音笔按下播放：「' + debt.quote + '」',
                  '李二拉过椅子背对着李大坐下：「左边。再往左一点。」'
                ];
              }
              return [
                '李二从兜里摸出录音笔播放原话：「' + (debt ? debt.quote : '') + '」',
                '李二：「我特意留着录音，今天能不能给个准话？」'
              ];
            },
            green: {
              preview: '现场兑现',
              getFeedback: (debt) => debt && debt.quote.indexOf('换我给你按一次') >= 0
                ? ['李二：「六万补偿收到了。按摩那笔，我还想要你亲自动手。」']
                : ['李二：「六万到账。我把这段录音删了。」'],
              flagKey: 'G09',
              flagVal: 'li2_paid',
              sign: '老板原话公证处',
              highlight: '被李二拿着录音笔当面讨回老板原话承诺。'
            },
            red: {
              preview: '重新协商',
              feedback: ['李二：「行，承诺折成六万。我这儿还有一份录音备份。」'],
              highlight: '企图打回旧承诺，结果被李二亮出云端备份。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李二：「我第一次拿着老板说过的话，真领到了钱。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '签发金色制度：老板说过的话到期自动兑付。'
            }
          },
          noDebtWatch: {
            preview: '无债吃瓜',
            result: ['李二搬来小板凳：「我没什么要讨的，我来看看你这次怎么圆。」'],
            green: {
              preview: '留下旁听',
              feedback: ['李二：「行，我把椅子搬近点，怕听不清。」'],
              flagKey: 'G09',
              flagVal: 'li2_watch',
              sign: '老板原话公证处',
              highlight: '允许无债员工搬小板凳前排围观讨债。'
            },
            red: {
              preview: '回去干活',
              feedback: ['李二：「我走了。录音笔替我留桌上。」'],
              highlight: '把吃瓜的李二赶回去干活，对方留下录音笔。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李二：「以后真给兑现？那我想先申请一个午觉。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '签发金色制度：老板承诺到期自动兑付。'
            }
          },
          allClean: {
            preview: '重新算账',
            result: ['李二算了三遍工资条：「你居然连句下次一定都没说过。」'],
            green: {
              preview: '正常下班',
              feedback: ['李二：「那我今天真走了啊？我真走了啊？」'],
              flagKey: 'G09',
              flagVal: 'clean_li2',
              sign: '老板原话公证处',
              highlight: '一局没画过饼，震惊得李二不敢相信真能准点下班。'
            },
            red: {
              preview: '再查一遍',
              feedback: ['李二：「翻到最早那页了，只有一句李二过来按背。」'],
              highlight: '查遍全司记录发现只有「李二过来按背」一条批示。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李二：「行，那你刚才说让我下班，可算数啊。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '零饼债基础上加签「说话算数」金色制度。'
            }
          }
        },
        li3: {
          hasDebt: {
            preview: '当面对质',
            getResult: (debt) => [
              '李三把老板原话打上大投影：「' + (debt ? debt.quote : '') + '」',
              '李三：「上集回顾。以下内容未经任何剪辑！」'
            ],
            green: {
              preview: '买断录音',
              feedback: ['李三：「六万收款成功！原片删除，花絮保留。」'],
              flagKey: 'G09',
              flagVal: 'li3_paid',
              sign: '老板原话公证处',
              highlight: '花六万从李三手里买断自己的画饼原片。'
            },
            red: {
              preview: '重剪一版',
              feedback: ['李三：「六万到账。结局改成《董事长含泪付款》。」'],
              highlight: '被李三把还债过程剪成《董事长含泪付款》。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李三：「结局太圆满了，这剧只能拍一季。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '现场兑现承诺，硬把三季讨债大戏拍成一季完结。'
            }
          },
          noDebtWatch: {
            preview: '无债吃瓜',
            result: ['李三扛起手机：「我没债，我来谈这场讨债大戏的改编权。」'],
            green: {
              preview: '允许拍摄',
              feedback: ['李三：「剧名定了：《老板今天还装不装傻》。」'],
              flagKey: 'G09',
              flagVal: 'li3_watch',
              sign: '老板原话公证处',
              highlight: '批准李三把讨债现场改编成《老板今天还装不装傻》。'
            },
            red: {
              preview: '禁止录像',
              feedback: ['李三：「行，改口述历史。第一章我已经背下来了。」'],
              highlight: '禁止录像后被李三当场背成口述历史。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李三：「都兑现了？那我含泪把第三季剧本砍掉。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '签发承诺兑付制度，逼停李三第三季剧本。'
            }
          },
          allClean: {
            preview: '拍成纪录',
            result: ['李三满脸困惑：「老板从来没画过饼，这题材平台说太失真！」'],
            green: {
              preview: '照实拍摄',
              feedback: ['李三：「片名定了：《她居然真的给钱》。」'],
              flagKey: 'G09',
              flagVal: 'clean_li3',
              sign: '老板原话公证处',
              highlight: '因从不画饼，被李三拍成奇闻纪录片《她居然真的给钱》。'
            },
            red: {
              preview: '换个频道',
              feedback: ['李三：「申报成科幻片了，审核一秒过！」'],
              highlight: '「从不画饼的老板」被归类为科幻片秒过审。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['李三：「第一次见老板主动给自己立规矩，再拍一条！」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '零饼债仍加签金色承诺兑付制度。'
            }
          }
        },
        li4: {
          hasDebt: {
            preview: '原件核验',
            getResult: (debt) => {
              const extra = debt && debt.quote.indexOf('转正') >= 0
                ? '他把胸牌上「实习」二字轻轻揭起一角。'
                : '下面还整齐印着三个签字栏。';
              return [
                '小李子掏出塑封原件：「' + (debt ? debt.quote : '') + '」',
                '小李子：「这是原件，另有三份复印件和公证申请。」' + extra
              ];
            },
            green: {
              preview: '折现处理',
              feedback: ['小李子：「六万到账。请问折现以后，我还需要叫小李子吗？」'],
              flagKey: 'G09',
              flagVal: 'li4_paid',
              sign: '老板原话公证处',
              highlight: '拿六万把小李子的塑封承诺原件折现平账。'
            },
            red: {
              preview: '退回重填',
              feedback: ['小李子：「已重新提交。收款证明一式四份，请签收。」'],
              highlight: '打回小李子讨债，收获一式四份公证收款证明。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['小李子：「已收到补偿。原件我想留着，第一次见它管用。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '兑现塑封承诺，让小李子见识到老板话真管用。'
            }
          },
          noDebtWatch: {
            preview: '无债吃瓜',
            result: ['小李子端坐记笔记：「我无个人诉求，负责记录您接下来要欠什么。」'],
            green: {
              preview: '准许记录',
              feedback: ['小李子：「报告，您刚才说准许。我已经记下来了。」'],
              flagKey: 'G09',
              flagVal: 'li4_watch',
              sign: '老板原话公证处',
              highlight: '批准小李子专职记录老板每一句随口承诺。'
            },
            red: {
              preview: '停止记录',
              feedback: ['小李子：「已记录停止记录的指令。从下一句开始停止。」'],
              highlight: '下令停止记录，结果停止指令本身被归档。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['小李子：「已建档。建议您下次开口前先看一眼余额。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '由小李子建立集团承诺自动兑付档案。'
            }
          },
          allClean: {
            preview: '复核记录',
            result: ['小李子掏出一只空饭盒：「经核查，公司饼类库存为零。我还以为管饭。」'],
            green: {
              preview: '发放午餐',
              feedback: ['小李子：「已收到肉饼一个。请问这算兑现还是新增？」'],
              flagKey: 'G09',
              flagVal: 'clean_li4',
              sign: '老板原话公证处',
              highlight: '因为没画过饼，真给小李子买了个真肉饼。'
            },
            red: {
              preview: '复查库存',
              feedback: ['小李子：「检查完冰箱了。确实没饼，只有半根葱。」'],
              highlight: '让小李子翻遍公司冰箱核查画饼库存。'
            },
            gold: {
              preview: '说话算数',
              feedback: ['小李子：「承诺登记册已建好，第一页先为您空着。」'],
              flagKey: 'K09',
              flagVal: 'honorPromise',
              sign: '承诺到期自动兑付',
              highlight: '零饼债状态下建成集团承诺登记册。'
            }
          }
        }
      }
    },

    // ================= E10 (上市 + 金章) =================
    {
      id: 'E10',
      index: 10,
      base: 36,
      isGold: true,
      goldTitle: '老板铃上市',
      goldPreview: '按铃敲钟',
      goldSign: '御用敲钟交易所',
      tag: '高潮 · 敲钟上市',
      title: '三年之期已到',
      propKey: 'ipoBell',
      getBrief: (flags) => {
        let lead = '「公司才开半天，李三坚持说三年之期已经到了。」';
        if (flags.K06) lead = '「按摩全国巡演火了！交易所急邀李总去敲钟。」';
        else if (flags.K09) lead = '「全行业都想看看，真给员工兑现承诺的老板长什么样！」';
        else if (flags.G06 === 'trailer') lead = '「斜方肌预告片爆了！交易所点名要请原班人马敲钟。」';
        return [lead, '李三高举手机倒数：「三、二、一，恭迎董事长上市！」'];
      },
      routes: {
        li2: {
          preview: '稳妥挂牌',
          result: ['李二满头大汗扛着大铜钟进门：「钟有点重，我拆下来送您桌上了。」'],
          green: {
            preview: '就地敲钟',
            feedback: ['李二：「上市成功！现在你一抬胳膊，全公司都得鼓掌。」'],
            flagKey: 'G10',
            flagVal: 'clock',
            sign: '集团上市交易处',
            highlight: '把交易所铜钟搬回老板桌就地敲钟上市。'
          },
          red: {
            preview: '送回原处',
            feedback: ['李二：「我背着钟跑回去了。交易所以为我是铜像揭幕。」'],
            highlight: '让李二背着大铜钟往返交易所充当铜像揭幕。'
          },
          gold: {
            preview: '按铃敲钟',
            feedback: ['李二：「好，以后您按铃我敲钟，顺便把肩膀按了。」'],
            flagKey: 'K10',
            flagVal: 'bellIPO',
            sign: '御用敲钟交易所',
            highlight: '签发金色特批：敲钟仪式改用李总桌面黄铜铃。'
          }
        },
        li3: {
          preview: '战神归来',
          result: ['李三递来保安服：「李总先隐瞒身份当三分钟保安，再让交易所全体起立！」'],
          green: {
            preview: '揭晓身份',
            feedback: ['李三：「全场起立鼓掌！只有保安队长还在催你交接班。」'],
            flagKey: 'G10',
            flagVal: 'dragon',
            sign: '集团上市交易处',
            highlight: '在交易所穿保安服隐瞒身份三分钟后战神归位。'
          },
          red: {
            preview: '再藏一层',
            feedback: ['李三：「再反转！保安是假的，董事长是真的，公司其实是保安队长的。」'],
            highlight: '上市反转过头，把公司产权演给了保安队长。'
          },
          gold: {
            preview: '按铃敲钟',
            feedback: ['李三：「铃声一响，前八十集得罪过您的人全部原地下跪！」'],
            flagKey: 'K10',
            flagVal: 'bellIPO',
            sign: '御用敲钟交易所',
            highlight: '金色特批：用李总服务铃给全网反派敲响战神钟。'
          }
        },
        li4: {
          preview: '办理上市',
          result: ['小李子立正汇报：「报告，已在早市租好摊位。旁边卖鸡蛋。」'],
          green: {
            preview: '开摊交易',
            feedback: ['小李子：「集团今日正式上市！买两股送一把葱。」'],
            flagKey: 'G10',
            flagVal: 'market',
            sign: '集团上市交易处',
            highlight: '把李大集团开进早市敲钟，买两股送一把葱。'
          },
          red: {
            preview: '重新选址',
            feedback: ['小李子：「已撤离早市。夜市摊位费便宜一半。」'],
            highlight: '嫌早市不够高端，连夜转战夜市挂牌上市。'
          },
          gold: {
            preview: '按铃敲钟',
            feedback: ['小李子：「铃已接入市场大喇叭，卖鸡蛋的也跟着敲了两个。」'],
            flagKey: 'K10',
            flagVal: 'bellIPO',
            sign: '御用敲钟交易所',
            highlight: '把老板黄铜铃接入早市广播成功上市。'
          }
        }
      }
    },

    // ================= E11 (终局三拍大审计 + 真选择去留) =================
    {
      id: 'E11',
      index: 11,
      base: 40,
      isGold: true,
      goldTitle: '李二永久保留',
      goldPreview: '这个不卖',
      goldSign: '李二永久保留席',
      isFinalAudit: true,
      tag: '终局 · 神秘投资人',
      title: '这个人卖不卖',
      propKey: 'blackCard',
      brief: [
        '协议内容：入股李大集团｜附加条件：李二转至投资方任职',
        '李二手里的筋膜枪停了。三个员工同时抬头看着李大。'
      ],
      routes: {
        li2: {
          preview: '谈谈条件',
          result: [
            '李二翻到合同最后一页，拿笔悄悄添了一行小字：「每天晚上得回来一趟，她睡前还要按。」',
            '投资人面无表情拿起橡皮，把那行字擦掉了。'
          ],
          green: {
            preview: '同意放人',
            feedback: ['「合同签了。李二拎着筋膜枪进了对面的电梯。」'],
            li2Status: 'ACQUIRED',
            flagKey: 'G11',
            flagVal: 'transfer',
            sign: '集团人才输送中心',
            highlight: '为拿最高入股金，亲手把御用按摩师李二卖给了投资人。'
          },
          red: {
            preview: '划掉名字',
            feedback: ['李二拿过笔把自己那行划掉：「我改好了。您投钱，我不走。」'],
            li2Status: 'STAYED',
            sign: '员工自愿留任办公室',
            highlight: '打回挖人协议，李二当面划掉自己名字赖着不走。'
          },
          gold: {
            preview: '这个不卖',
            feedback: ['李大把金章稳稳砸在协议上：「股份可以卖。这个不卖。」'],
            li2Status: 'RESERVED',
            flagKey: 'K11',
            flagVal: 'keepLi2',
            sign: '李二永久保留席',
            highlight: '当面拒绝首富亲妈挖人：「股份可以卖，这个不卖。」'
          }
        },
        li3: {
          preview: '隐藏条款',
          result: [
            '李三翻到合同第八十一页：「想带走李二？请先扫码解锁他的真实身份。」',
            '投资人扫了码，手机屏幕弹出四个大字：李总专用。'
          ],
          green: {
            preview: '同意放人',
            feedback: ['「投资人买下独家版权。男主角李二今天就得进组。」'],
            li2Status: 'ACQUIRED',
            flagKey: 'G11',
            flagVal: 'transfer',
            sign: '集团人才输送中心',
            highlight: '把「李总专用」李二的独家版权卖给了投资人。'
          },
          red: {
            preview: '改写结局',
            feedback: ['李二抢过笔划掉自己名字：「你们俩慢慢编，我不演了。」'],
            li2Status: 'STAYED',
            sign: '员工自愿留任办公室',
            highlight: '终局打回剧本，李二亲自改写结局留守李大集团。'
          },
          gold: {
            preview: '这个不卖',
            feedback: ['李大把金章稳稳砸在协议上：「股份可以卖。这个不卖。」'],
            li2Status: 'RESERVED',
            flagKey: 'K11',
            flagVal: 'keepLi2',
            sign: '李二永久保留席',
            highlight: '当面拒绝首富亲妈挖人：「股份可以卖，这个不卖。」'
          }
        },
        li4: {
          preview: '清点资产',
          result: [
            '小李子核完资产表，把李二往老板椅后面推了半步。',
            '小李子：「桌椅电脑筋膜枪都能卖。李二没贴资产编号，属于老板自带物品。」'
          ],
          green: {
            preview: '同意放人',
            feedback: ['「已补办离岗手续。请李总签收一张空椅子。」'],
            li2Status: 'ACQUIRED',
            flagKey: 'G11',
            flagVal: 'transfer',
            sign: '集团人才输送中心',
            highlight: '把老板自带物品李二打包卖给了首富亲妈。'
          },
          red: {
            preview: '移出名单',
            feedback: ['李二亲手划掉自己名字：「自带的东西，当然得自己带回去。」'],
            li2Status: 'STAYED',
            sign: '员工自愿留任办公室',
            highlight: '将李二归类为老板随身携带物品，拒绝交割。'
          },
          gold: {
            preview: '这个不卖',
            feedback: ['李大把金章稳稳砸在协议上：「股份可以卖。这个不卖。」'],
            li2Status: 'RESERVED',
            flagKey: 'K11',
            flagVal: 'keepLi2',
            sign: '李二永久保留席',
            highlight: '当面拒绝首富亲妈挖人：「股份可以卖，这个不卖。」'
          }
        }
      },
      codas: {
        ACQUIRED: {
          title: '您呼叫的李二已被收购',
          lines: [
            '电梯门合上，办公室突然安静下来。',
            '李大坐回老板椅，习惯性抬手按了一下黄铜铃。叮——',
            '椅背后面空空的。铃牌翻了一面：您呼叫的李二已被收购。',
            '小李子从桌底递上一只按摩球：「报告，这个还属于我们。」'
          ],
          useMassageArt: false
        },
        STAYED: {
          title: '我自己划的',
          lines: [
            '李二把划过名字的合同塞回投资人手里，电梯门关上。',
            '李大：「你不是说累吗？」',
            '李二把筋膜枪放回顺手位置：「累归累，我也没说要走啊。」'
          ],
          useMassageArt: true
        },
        RESERVED: {
          title: '这个不卖',
          lines: [
            '投资人收走合同，电梯门合上。李二站在老板椅后面。',
            '李二：「都谈完了，还按啊？」',
            '李大抬手点了点右肩。',
            '李二把筋膜枪从一档调到二档，嗡——「行。往前坐点。」'
          ],
          useMassageArt: true
        }
      }
    }
  ];

  const ENDINGS = {
    END01: {
      id: 'END01',
      title: '全球肩颈控股董事长',
      subtitle: '公司全部业务围绕两个核心展开。\n左肩和右肩。',
      useMassageArtIfStayed: true,
      sceneStayed: '金像下面挂着集团架构图，只有两个部门：左肩业务部、右肩业务部。\n李二站在两点之间：「今天先开发哪边？」',
      sceneAcquired: '金像下面挂着左肩部与右肩部牌子。\n小李子立正汇报：「报告，两个部门的负责人都跳槽了。」'
    },
    END02: {
      id: 'END02',
      title: '九块九短剧女皇',
      subtitle: '为了少付九块九。\n自己养了一整个剧组。',
      useMassageArtIfStayed: false,
      sceneStayed: '老板椅变成贵宾观影席，李三举场记板，小李子抱亲子鉴定。\n李二披着桌布第三次走进来：「又是我失忆啊？」',
      sceneAcquired: '老板椅变成贵宾观影席，桌底塞着广告同款。\n李三举着场记板：「男主被挖走了。下一集改拍追夫！」'
    },
    END03: {
      id: 'END03',
      title: '短剧配按摩双料霸总',
      subtitle: '看着短剧按着肩。\n顺手把公司开到了 {F} 楼。',
      useMassageArtIfStayed: true,
      sceneStayed: '手机架在五百万合同上，短剧正停在反转一帧。\n李大：「往左一点。」李二：「肩膀还是进度条？」',
      sceneAcquired: '老板椅后留着一个空位。\n李三轻声汇报：「按肩那位走了，剧已经替您暂停了。」'
    },
    END04: {
      id: 'END04',
      title: '全公司唯一的外人',
      subtitle: '三个员工建了个群。\n群名叫公司全员。',
      useMassageArtIfStayed: false,
      sceneStayed: '门上贴着一张手写通知：「本次会议主要讨论李总，请李总回避。」',
      sceneAcquired: '门上贴着通知：「本次会议主要讨论李总，请李总回避。」\n角标提示：李二已通过外部账号加入会议。'
    },
    END05: {
      id: 'END05',
      title: '李大大饼连锁创始人',
      subtitle: '开业当天卖出 {P} 张饼。\n最后全让自己买单了。',
      useMassageArtIfStayed: false,
      sceneStayed: '外墙挂满老板盖章的承诺小票，小李子夹出一张热乎 A4 纸：「李总，还是老样子？一个转正，两个加薪？」',
      sceneAcquired: '外墙挂满老板盖章的承诺小票，小李子夹出一张热乎 A4 纸：「李总，李二那张饼我已经折现寄过去了。」'
    },
    END06: {
      id: 'END06',
      title: '李总说什么都对',
      subtitle: '公司制度共 {K} 条。\n全在老板高兴的时候定的。',
      useMassageArtIfStayed: false,
      sceneStayed: '大厅挂满金色制度牌匾。小李子举着空白牌匾蘸满墨：「您随便说，我现写。」',
      sceneAcquired: '大厅挂满金色制度牌匾。小李子蘸满墨：「您随便说，我现写。下一条是不是把李二买回来？」'
    },
    END07: {
      id: 'END07',
      title: '李半城',
      subtitle: '地下室租的。\n现在房东租我的。',
      useMassageArtIfStayed: false,
      sceneStayed: '整条商业街的楼顶全挂上了李大集团灯箱。\n李二拿着工资条：「你都这么有钱了，筋膜枪能不能买个无线的？」',
      sceneAcquired: '整条商业街的灯箱全写着李大集团。\n李大翻开投资协议：「把他买回来多少钱？」小李子已掏出计算器。'
    },
    END08: {
      id: 'END08',
      title: '小公司里最大的官',
      subtitle: '公司门口一共四把椅子。\n我坐最大的。',
      useMassageArtIfStayed: false,
      sceneStayed: '李大翘着脚坐在老板椅上，李三架手机，小李子推来奶茶。\n李二：「还有事吗？」李大：「有，水有点远。」',
      sceneAcquired: '李大翘着脚坐在老板椅上：「水有点远。」\n小李子拿卷尺认真量完：「报告，三点七厘米。」'
    }
  };

  const REVIEWS = {
    li2: [
      { test: (s) => s.li2Status === 'ACQUIRED', text: '「她刚把我卖了。电梯还没到一楼就按铃了。」' },
      { test: (s) => s.bellMassage === 2, text: '「我现在闭着眼都能摸出她哪儿酸。」' },
      { test: (s) => s.flags.K11 === 'keepLi2', text: '「股份卖了，我没卖。明天还得来。」' },
      { test: (s) => s.li2Status === 'STAYED', text: '「名字我自己划的。她还真准备让我走啊？」' },
      { test: (s) => s.bellHistory.some((b) => b.id === 'B01'), text: '「她让我按空气。我还真按了两下。」' },
      { test: (s) => s.bellHistory.some((b) => b.id === 'B02'), text: '「下次按肩之前，我先把桌上的章收起来。」' },
      { test: (s) => s.retaliations.li2 >= 1, text: '「免费体验到期了。她还想换另一边接着按。」' },
      { test: (s) => s.pieDebts.filter((d) => d.employee === 'li2').length >= 2, text: '「假期攒够了，没攒够请假的胆子。」' },
      { test: (s) => s.dispatchCount.li2 >= 7, text: '「公司三个人，怎么活儿都认识我？」' },
      { test: () => true, text: '「她今天没怎么喊我，手还有点闲。」' }
    ],
    li3: [
      { test: (s) => s.bellDrama === 2, text: '「老板嫌九块九贵，给剧组批了三十四万。」' },
      { test: (s) => s.bellHistory.some((b) => b.id === 'B04'), text: '「龙王刚跪完，转头就去给董事长按肩。」' },
      { test: (s) => s.bellHistory.some((b) => b.id === 'B03'), text: '「广告播三十秒，破壁机能用好多年。」' },
      { test: (s) => s.retaliations.li3 >= 1, text: '「她让我删掉的那一版，播放量最高。」' },
      { test: (s) => s.flags.G01 === 'paywall', text: '「电梯门一共开了两厘米，够剪三集。」' },
      { test: (s) => Boolean(s.flags.E01_MOTHER), text: '「保洁是首富亲妈这事，我当时真是瞎编的。」' },
      { test: (s) => s.pieDebts.length >= 3, text: '「老板的承诺我都录了，够拍三季。」' },
      { test: (s) => s.flags.G10 === 'dragon', text: '「她当了三分钟保安，站岗时间最长。」' },
      { test: () => true, text: '「这家公司一天的事，我得分八十集讲。」' }
    ],
    li4: [
      { test: (s) => s.pieDebts.some((d) => d.employee === 'li4' && d.quote.indexOf('转正') >= 0), text: '「我已经改叫小李子了，还差哪个手续？」' },
      { test: (s) => s.bellHistory.some((b) => b.id === 'B03'), text: '「六台破壁机都能正常使用，已逐台验证。」' },
      { test: (s) => s.flags.G03 === 'wall', text: '「门槛一米八。您说的一点，我理解错了。」' },
      { test: (s) => s.flags.G10 === 'market', text: '「公司已成功上市，葱卖得最好。」' },
      { test: (s) => s.retaliations.li4 >= 1, text: '「董事长重新入职的申请，目前还在我这里。」' },
      { test: (s) => s.flags.K11 === 'keepLi2', text: '「李二属于私人用品，我已贴上禁止外借。」' },
      { test: (s) => s.li2Status === 'ACQUIRED', text: '「李二的椅子还在，请问我现在能转正吗？」' },
      { test: (s) => s.flags.G08 === 'recall_li4', text: '「硒鼓不肯配合调查，已更换。」' },
      { test: () => true, text: '「改名小李子的手续已经办完，请问实习期还剩多久？」' }
    ]
  };

  const GAME_DATA = {
    FLOOR_THRESHOLDS,
    EMPLOYEES,
    RETALIATIONS,
    BELLS,
    ORDERS,
    ENDINGS,
    REVIEWS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GAME_DATA;
  } else {
    root.GAME_DATA = GAME_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
