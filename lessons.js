// Mỗi dòng: chữ Trung | pinyin | nghĩa. Trong cụm từ và câu, dấu cách ngăn các từ (dùng cho bài ghép câu).
const BAI_CO_SAN = [
{id:'hsk1-bai-4', nhom:'HSK 1', ten:"Bài 4: Cô ấy là ai?", tu:`
她 | tā | cô ấy, bà ấy
他 | tā | anh ấy, ông ấy
谁 | shéi | ai
的 | de | của (dùng sau định ngữ)
汉语 | Hànyǔ | tiếng Trung, tiếng Hán
哪 | nǎ | nào
哪儿 | nǎr | đâu
同学 | tóngxué | bạn học
朋友 | péngyou | bạn bè
呢 | ne | còn... thì sao? (trợ từ hỏi)
老师 | lǎoshī | giáo viên
学生 | xuésheng | học sinh
老板 | lǎobǎn | ông chủ
这 | zhè | đây, này
那 | nà | kia, đó
女朋友 | nǚpéngyou | bạn gái
男朋友 | nánpéngyou | bạn trai
中国人 | Zhōngguórén | người Trung Quốc
越南人 | Yuènánrén | người Việt Nam
美国人 | Měiguórén | người Mỹ
日本人 | Rìběnrén | người Nhật
韩国人 | Hánguórén | người Hàn Quốc`, cum:`
我 的 老师 | wǒ de lǎoshī | giáo viên của tôi
我 的 朋友 | wǒ de péngyou | bạn của tôi
我 的 同学 | wǒ de tóngxué | bạn học của tôi
汉语 老师 | Hànyǔ lǎoshī | giáo viên tiếng Trung
她 的 老板 | tā de lǎobǎn | ông chủ của cô ấy
她 的 日本 老板 | tā de Rìběn lǎobǎn | ông chủ Nhật Bản của cô ấy
这个 同学 | zhège tóngxué | người bạn học này
那个 同学 | nàge tóngxué | người bạn học kia`, cau:`
她 是 中国人 。 | Tā shì Zhōngguórén. | Cô ấy là người Trung Quốc.
他 是 越南人 。 | Tā shì Yuènánrén. | Ông ấy là người Việt Nam.
她们 是 美国人 。 | Tāmen shì Měiguórén. | Các cô ấy là người Mỹ.
他 叫 什么 名字 ？ | Tā jiào shénme míngzi? | Anh ấy tên gì?
你 是 哪 国 人 ？ | Nǐ shì nǎ guó rén? | Bạn là người nước nào?
他 是 我 的 同学 。 | Tā shì wǒ de tóngxué. | Anh ấy là bạn học của tôi.
她 是 我 的 朋友 。 | Tā shì wǒ de péngyou. | Cô ấy là bạn của tôi.
你 是 谁 ？ | Nǐ shì shéi? | Bạn là ai?
谁 是 李 月 ？ | Shéi shì Lǐ yuè? | Ai là Lý Nguyệt?
他 呢 ？ | Tā ne? | Anh ấy thì sao?
她 是 李 老师 的 学生 。 | Tā shì Lǐ lǎoshī de xuésheng. | Cô ấy là học sinh của cô giáo Lý.
她 是 我 的 汉语 老师 ， 她 叫 李 月 。 | Tā shì wǒ de Hànyǔ lǎoshī, tā jiào Lǐ yuè. | Cô ấy là giáo viên tiếng Hán của tôi. Cô ấy là Lý Nguyệt.
我 是 美国人 ， 你 呢 ？ | Wǒ shì Měiguórén, nǐ ne? | Tôi là người Mỹ, còn bạn?
你 的 汉语 老师 是 哪 国 人 ？ | Nǐ de Hànyǔ lǎoshī shì nǎ guó rén? | Giáo viên tiếng Hán của bạn là người nước nào?
你 的 汉语 老师 叫 什么 名字 ？ | Nǐ de Hànyǔ lǎoshī jiào shénme míngzi? | Giáo viên tiếng Hán của bạn tên là gì?
你 的 中国 朋友 是 谁 ？ | Nǐ de Zhōngguó péngyou shì shéi? | Người bạn Trung Quốc của bạn là ai?
我 的 老板 是 中国人 。 | Wǒ de lǎobǎn shì Zhōngguórén. | Ông chủ tôi là người Trung Quốc.
我 的 汉语 老师 是 越南人 。 | Wǒ de Hànyǔ lǎoshī shì Yuènánrén. | Giáo viên tiếng Trung của tôi là người Việt Nam.
我 的 同学 是 美国人 。 | Wǒ de tóngxué shì Měiguórén. | Bạn cùng học của tôi là người Mỹ.
她 是 我 老板 的 朋友 。 | Tā shì wǒ lǎobǎn de péngyou. | Cô ấy là bạn của ông chủ tôi.
谁 是 你 的 老板 ？ | Shéi shì nǐ de lǎobǎn? | Ai là ông chủ của bạn?
她 是 谁 的 老师 ？ | Tā shì shéi de lǎoshī? | Cô ấy là giáo viên của ai?
这个 人 是 谁 ？ | Zhège rén shì shéi? | Người này là ai?
那个 人 是 谁 ？ | Nàge rén shì shéi? | Người kia là ai?
这个 人 是 老师 吗 ？ | Zhège rén shì lǎoshī ma? | Người này là giáo viên phải không?
那个 人 是 老板 吗 ？ | Nàge rén shì lǎobǎn ma? | Người kia là ông chủ phải không?
这 是 谁 ？ 是 你 的 老板 吗 ？ | Zhè shì shéi? Shì nǐ de lǎobǎn ma? | Đây là ai? Là ông chủ của bạn hả?
我 的 老板 是 日本人 ， 不 是 韩国人 。 | Wǒ de lǎobǎn shì Rìběnrén, bú shì Hánguórén. | Ông chủ của tôi là người Nhật, không phải người Hàn.
她 是 谁 的 英语 老师 ？ | Tā shì shéi de Yīngyǔ lǎoshī? | Cô ấy là giáo viên tiếng Anh của ai?
这个 人 不 是 我 的 老板 。 | Zhège rén bú shì wǒ de lǎobǎn. | Người này không phải ông chủ của tôi.`},
{id:'hsk1-bai-5', nhom:'HSK 1', ten:"Bài 5: Gia đình và tuổi tác", tu:`
家 | jiā | nhà, gia đình
家人 | jiārén | người nhà
有 | yǒu | có
没有 | méiyǒu | không có
口 | kǒu | khẩu (lượng từ cho người trong nhà)
女儿 | nǚ'ér | con gái
儿子 | érzi | con trai
几 | jǐ | mấy (hỏi số dưới 10)
岁 | suì | tuổi
今年 | jīnnián | năm nay
明年 | míngnián | sang năm
去年 | qùnián | năm ngoái
多 | duō | nhiều
少 | shǎo | ít
爸爸 | bàba | bố
妈妈 | māma | mẹ
哥哥 | gēge | anh trai
姐姐 | jiějie | chị gái
弟弟 | dìdi | em trai
妹妹 | mèimei | em gái
孩子 | háizi | con, trẻ em
爷爷 | yéye | ông nội
奶奶 | nǎinai | bà nội
外公 | wàigōng | ông ngoại
外婆 | wàipó | bà ngoại
丈夫 | zhàngfu | chồng
妻子 | qīzi | vợ
大家 | dàjiā | mọi người
介绍 | jièshào | giới thiệu`, cum:`
我 的 家人 | wǒ de jiārén | người nhà của tôi
一 口 人 | yì kǒu rén | một người (trong nhà)
我 的 女儿 | wǒ de nǚ'ér | con gái của tôi
多 大 | duō dà | bao nhiêu tuổi
大家 好 | dàjiā hǎo | chào cả nhà, chào mọi người
还 没有 | hái méiyǒu | vẫn chưa có`, cau:`
他 是 你 的 家人 吗 ？ | Tā shì nǐ de jiārén ma? | Anh ấy là người nhà của bạn phải không?
有 人 吗 ？ | Yǒu rén ma? | Có ai không?
你 家 有 几 口 人 ？ | Nǐ jiā yǒu jǐ kǒu rén? | Nhà bạn có mấy người?
我 家 有 四 口 人 。 | Wǒ jiā yǒu sì kǒu rén. | Nhà tôi có 4 người.
你 有 女儿 吗 ？ | Nǐ yǒu nǚ'ér ma? | Bạn có con gái không?
我 没有 女儿 。 | Wǒ méiyǒu nǚ'ér. | Tôi không có con gái.
你 女儿 几 岁 了 ？ | Nǐ nǚ'ér jǐ suì le? | Con gái bạn mấy tuổi rồi?
她 今年 四 岁 了 。 | Tā jīnnián sì suì le. | Năm nay nó 4 tuổi rồi.
李 老师 今年 五十 岁 了 。 | Lǐ lǎoshī jīnnián wǔshí suì le. | Cô giáo Lý năm nay 50 tuổi rồi.
我 朋友 的 女儿 今年 四 岁 了 。 | Wǒ péngyou de nǚ'ér jīnnián sì suì le. | Con gái của bạn tôi năm nay 4 tuổi rồi.
你 多 大 了 ？ | Nǐ duō dà le? | Bạn bao nhiêu tuổi rồi?
我 今年 二十 岁 。 | Wǒ jīnnián èrshí suì. | Năm nay tôi 20 tuổi.
李 老师 的 女儿 今年 多 大 了 ？ | Lǐ lǎoshī de nǚ'ér jīnnián duō dà le? | Con gái cô Lý năm nay bao nhiêu tuổi rồi?
你 有 孩子 了 吗 ？ | Nǐ yǒu háizi le ma? | Bạn có con chưa?
我 有 两 个 孩子 ， 一 个 儿子 和 一 个 女儿 。 | Wǒ yǒu liǎng ge háizi, yí ge érzi hé yí ge nǚ'ér. | Tôi có 2 đứa con, 1 trai và 1 gái.
我 有 一 个 哥哥 。 | Wǒ yǒu yí ge gēge. | Tôi có 1 anh trai.
我 有 两 个 弟弟 。 | Wǒ yǒu liǎng ge dìdi. | Tôi có 2 em trai.
我 没有 哥哥 ， 我 有 一 个 弟弟 和 一 个 妹妹 。 | Wǒ méiyǒu gēge, wǒ yǒu yí ge dìdi hé yí ge mèimei. | Tôi không có anh trai, tôi có 1 em trai và 1 em gái.
我 爸妈 有 三 个 孩子 ， 两 个 儿子 ， 一 个 女儿 。 | Wǒ bàmā yǒu sān ge háizi, liǎng ge érzi, yí ge nǚ'ér. | Ba mẹ tôi có 3 người con, 2 trai 1 gái.
我 哥哥 有 两 个 孩子 ， 都 是 女儿 。 | Wǒ gēge yǒu liǎng ge háizi, dōu shì nǚ'ér. | Anh trai tôi có 2 đứa con, đều là con gái.
我 爷爷 奶奶 有 九 个 孩子 。 | Wǒ yéye nǎinai yǒu jiǔ ge háizi. | Ông bà nội tôi có 9 người con.
她 哥哥 是 我 的 同学 。 | Tā gēge shì wǒ de tóngxué. | Anh trai của cô ấy là bạn cùng học của tôi.
你 的 老板 有 女儿 吗 ？ 漂亮 吗 ？ | Nǐ de lǎobǎn yǒu nǚ'ér ma? Piàoliang ma? | Ông chủ của bạn có con gái phải không? Đẹp không?
这 是 我 姐姐 的 女儿 ， 不 是 我 的 孩子 。 | Zhè shì wǒ jiějie de nǚ'ér, bú shì wǒ de háizi. | Đây là con gái của chị tôi, không phải con tôi.
他 的 女儿 是 我 的 学生 。 | Tā de nǚ'ér shì wǒ de xuésheng. | Con gái của anh ấy là học trò của tôi.
那个 人 是 你 哥哥 吗 ？ | Nàge rén shì nǐ gēge ma? | Người kia có phải là anh trai bạn không?
我 介绍 一下 。 | Wǒ jièshào yíxià. | Tôi xin giới thiệu một chút.
我 有 两 个 孩子 ， 都 是 学生 。 | Wǒ yǒu liǎng ge háizi, dōu shì xuésheng. | Tôi có 2 đứa con, đều là học sinh.`},
{id:'hsk1-bai-6', nhom:'HSK 1', ten:"Bài 6: Tôi biết nói tiếng Trung", tu:`
说 | shuō | nói
写 | xiě | viết
读 | dú | đọc
听 | tīng | nghe
菜 | cài | món ăn, rau
很 | hěn | rất
好吃 | hǎochī | ngon
做 | zuò | làm
做菜 | zuòcài | nấu ăn
怎么 | zěnme | thế nào, làm sao
会 | huì | biết (qua học tập)
知道 | zhīdào | biết (thông tin, không qua học tập)
听说 | tīngshuō | nghe nói
汉字 | Hànzì | chữ Hán
字 | zì | chữ
看 | kàn | nhìn, xem
好看 | hǎokàn | nhìn đẹp
好听 | hǎotīng | nghe hay
美 | měi | đẹp
帅哥 | shuàigē | soái ca, anh đẹp trai
都 | dōu | đều`, cum:`
说 汉语 | shuō Hànyǔ | nói tiếng Trung
中国 菜 | Zhōngguó cài | món Trung Quốc
越南 菜 | Yuènán cài | món Việt Nam
怎么 说 | zěnme shuō | nói thế nào
怎么 听 | zěnme tīng | nghe thế nào
怎么 写 | zěnme xiě | viết thế nào
怎么 读 | zěnme dú | đọc thế nào
怎么 吃 | zěnme chī | ăn thế nào
会 说 汉语 | huì shuō Hànyǔ | biết nói tiếng Trung
会 做菜 | huì zuòcài | biết nấu ăn
会 写 汉字 | huì xiě Hànzì | biết viết chữ Hán
会 一点儿 | huì yìdiǎnr | biết một chút
不 会 做菜 | bú huì zuòcài | không biết nấu ăn`, cau:`
我 读 ， 你们 写 。 | Wǒ dú, nǐmen xiě. | Tôi đọc, các bạn viết.
你 听 我 说 。 | Nǐ tīng wǒ shuō. | Bạn nghe tôi nói.
我们 说 汉语 。 | Wǒmen shuō Hànyǔ. | Chúng ta nói tiếng Trung.
中国 菜 好吃 吗 ？ | Zhōngguó cài hǎochī ma? | Món Trung Quốc ngon không?
中国 菜 很 好吃 。 | Zhōngguó cài hěn hǎochī. | Món Trung Quốc rất ngon.
我 妈妈 做 中国 菜 。 | Wǒ māma zuò Zhōngguó cài. | Mẹ tôi nấu món Trung Quốc.
她 会 说 汉语 吗 ？ | Tā huì shuō Hànyǔ ma? | Cô ấy biết nói tiếng Trung không?
我 会 说 汉语 。 | Wǒ huì shuō Hànyǔ. | Tôi biết nói tiếng Trung.
她 妈妈 会 说 汉语 吗 ？ | Tā māma huì shuō Hànyǔ ma? | Mẹ cô ấy biết nói tiếng Trung không?
她 不 会 说 汉语 。 | Tā bú huì shuō Hànyǔ. | Cô ấy không biết nói tiếng Trung.
你 会 做 中国 菜 吗 ？ | Nǐ huì zuò Zhōngguó cài ma? | Bạn có biết nấu món Trung Quốc không?
你 会 写 汉字 吗 ？ | Nǐ huì xiě Hànzì ma? | Bạn có biết viết chữ Hán không?
我 会 写 。 | Wǒ huì xiě. | Tôi biết viết.
这个 字 怎么 写 ？ | Zhège zì zěnme xiě? | Chữ Hán này viết như thế nào?
对不起 ， 这个 字 我 会 读 ， 不 会 写 。 | Duìbuqǐ, zhège zì wǒ huì dú, bú huì xiě. | Xin lỗi, chữ Hán này tôi biết đọc, không biết viết.
你 知道 他 去 哪儿 吗 ？ | Nǐ zhīdào tā qù nǎr ma? | Bạn có biết anh ấy đi đâu không?
你 写 的 字 很 好看 。 | Nǐ xiě de zì hěn hǎokàn. | Chữ bạn viết rất đẹp.
他 写 的 汉字 很 好看 。 | Tā xiě de Hànzì hěn hǎokàn. | Chữ Hán của anh ta viết rất đẹp.
你 做 的 菜 很 好吃 。 | Nǐ zuò de cài hěn hǎochī. | Món bạn nấu rất ngon.
她 写 的 字 很 美 。 | Tā xiě de zì hěn měi. | Chữ cô ấy viết rất đẹp.
今天 你 很 好看 。 | Jīntiān nǐ hěn hǎokàn. | Hôm nay em rất đẹp.
我 不 知道 怎么 做 。 | Wǒ bù zhīdào zěnme zuò. | Tôi không biết làm như thế nào.
我 不 知道 这个 字 怎么 写 。 | Wǒ bù zhīdào zhège zì zěnme xiě. | Tôi không biết chữ này viết như thế nào.
这个 中国 菜 你 是 怎么 做 的 ？ 很 好吃 。 | Zhège Zhōngguó cài nǐ shì zěnme zuò de? Hěn hǎochī. | Món Trung Quốc này bạn nấu như thế nào? Rất ngon.
听说 你 会 日语 ， 这个 字 怎么 读 ？ | Tīngshuō nǐ huì Rìyǔ, zhège zì zěnme dú? | Nghe nói bạn biết tiếng Nhật, chữ này đọc sao vậy?`},
{id:'hsk1-bai-7', nhom:'HSK 1', ten:"Bài 7: Hôm nay ngày mấy?", tu:`
今天 | jīntiān | hôm nay
明天 | míngtiān | ngày mai
昨天 | zuótiān | hôm qua
前天 | qiántiān | hôm kia
后天 | hòutiān | ngày kia
月 | yuè | tháng
号 | hào | ngày (trong tháng)
年 | nián | năm
星期 | xīngqī | tuần, thứ
星期三 | xīngqīsān | thứ tư
星期四 | xīngqīsì | thứ năm
星期五 | xīngqīwǔ | thứ sáu
星期六 | xīngqīliù | thứ bảy
星期天 | xīngqītiān | chủ nhật
问 | wèn | hỏi
请 | qǐng | mời, xin
去 | qù | đi
学校 | xuéxiào | trường học
大学 | dàxué | trường đại học
书 | shū | sách
看书 | kàn shū | đọc sách
公司 | gōngsī | công ty
本 | běn | cuốn (lượng từ của sách)`, cum:`
一 个 月 | yí ge yuè | 1 tháng
两 个 月 | liǎng ge yuè | 2 tháng
一月 | yīyuè | tháng 1
二 月 | èr yuè | tháng 2
上 个 月 | shàng ge yuè | tháng trước
下 个 月 | xià ge yuè | tháng sau
四 月 二十 号 | sì yuè èrshí hào | ngày 20 tháng 4
哪 年 | nǎ nián | năm nào
几 年 | jǐ nián | mấy năm
请问 | qǐngwèn | xin hỏi
请 坐 | qǐng zuò | mời ngồi
请 说 | qǐng shuō | mời nói
请 喝 茶 | qǐng hē chá | mời uống trà
请 读 | qǐng dú | mời đọc
请 听 | qǐng tīng | mời nghe
吃 中国 菜 | chī Zhōngguó cài | ăn món Trung Quốc
谁 的 书 | shéi de shū | sách của ai
什么 书 | shénme shū | sách gì
汉语 书 | Hànyǔ shū | sách tiếng Trung
这个 星期六 | zhège xīngqīliù | thứ 7 tuần này
一 本 中文 书 | yì běn Zhōngwén shū | một cuốn sách tiếng Trung
去 公司 | qù gōngsī | đến công ty
去 学校 | qù xuéxiào | đến trường học`, cau:`
你 问 他 。 | Nǐ wèn tā. | Bạn hỏi anh ấy.
叫 他 问 老师 。 | Jiào tā wèn lǎoshī. | Kêu anh ấy hỏi cô.
你 问 谁 ？ | Nǐ wèn shéi? | Bạn hỏi ai?
今天 几 号 ？ | Jīntiān jǐ hào? | Hôm nay ngày mấy?
今天 三 号 。 | Jīntiān sān hào. | Hôm nay ngày 3.
今天 星期 几 ？ | Jīntiān xīngqī jǐ? | Hôm nay là thứ mấy?
星期三 是 几 月 几 号 ？ | Xīngqīsān shì jǐ yuè jǐ hào? | Thứ 4 là ngày mấy tháng mấy?
今天 是 八 月 二十一 号 ， 星期三 。 | Jīntiān shì bā yuè èrshíyī hào, xīngqīsān. | Hôm nay thứ 4 ngày 21 tháng 8.
我们 去 你 家 。 | Wǒmen qù nǐ jiā. | Chúng tôi đến nhà bạn.
我 去 美国 。 | Wǒ qù Měiguó. | Tôi đi Mỹ.
我 去 中国 吃 中国 菜 。 | Wǒ qù Zhōngguó chī Zhōngguó cài. | Tôi đi Trung Quốc ăn món Trung Quốc.
这 是 李 月 的 汉语 书 。 | Zhè shì Lǐ yuè de Hànyǔ shū. | Đây là sách tiếng Trung của Lý Nguyệt.
我 看 你 做菜 。 | Wǒ kàn nǐ zuòcài. | Tôi xem bạn nấu ăn.
四 月 二十五 号 是 星期 几 ？ | Sì yuè èrshíwǔ hào shì xīngqī jǐ? | Ngày 25 tháng 4 là thứ mấy?
今天 我 儿子 来 学校 看书 。 | Jīntiān wǒ érzi lái xuéxiào kàn shū. | Hôm nay con trai tôi đến trường đọc sách.
今天 星期天 ， 你 来 公司 做 什么 ？ | Jīntiān xīngqītiān, nǐ lái gōngsī zuò shénme? | Hôm nay chủ nhật, bạn đến công ty làm gì?
这个 星期五 我 去 中国 。 | Zhège xīngqīwǔ wǒ qù Zhōngguó. | Thứ 6 này tôi đi Trung Quốc.
这 是 我 女儿 的 学校 。 | Zhè shì wǒ nǚ'ér de xuéxiào. | Đây là trường học của con gái tôi.
去年 十 月 我 去 北京 了 。 | Qùnián shí yuè wǒ qù Běijīng le. | Tháng 10 năm ngoái tôi đi Bắc Kinh rồi.
今年 四 月 三十 号 是 星期四 。 | Jīnnián sì yuè sānshí hào shì xīngqīsì. | Ngày 30 tháng 4 năm nay là thứ 5.
星期五 是 五 月 一号 ， 我们 不 去 学校 。 | Xīngqīwǔ shì wǔ yuè yī hào, wǒmen bú qù xuéxiào. | Thứ 6 là ngày 1 tháng 5, chúng tôi không đến trường.`},
{id:'hsk1-bai-8', nhom:'HSK 1', ten:"Bài 8: Tôi muốn uống trà", tu:`
早上 | zǎoshang | buổi sáng
中午 | zhōngwǔ | buổi trưa
下午 | xiàwǔ | buổi chiều
晚上 | wǎnshang | buổi tối
早 | zǎo | sớm
晚 | wǎn | muộn
想 | xiǎng | muốn, nhớ, nghĩ
米饭 | mǐfàn | cơm
面包 | miànbāo | bánh mì
面条 | miàntiáo | mì sợi
包子 | bāozi | bánh bao
饺子 | jiǎozi | sủi cảo
馒头 | mántou | màn thầu
鸡蛋 | jīdàn | trứng gà
高楼面 | gāolóumiàn | cao lầu
茶 | chá | trà
奶茶 | nǎichá | trà sữa
咖啡 | kāfēi | cà phê
啤酒 | píjiǔ | bia
酒 | jiǔ | rượu
碗 | wǎn | tô, bát
杯 | bēi | ly (lượng từ)
杯子 | bēizi | cái ly
买 | mǎi | mua
卖 | mài | bán
商店 | shāngdiàn | cửa hàng
人民币 | rénmínbì | nhân dân tệ
越南盾 | Yuènándùn | Việt Nam đồng
美元 | měiyuán | đô la Mỹ
一共 | yígòng | tổng cộng`, cum:`
很 早 | hěn zǎo | rất sớm
很 晚 | hěn wǎn | rất muộn
今天 早上 | jīntiān zǎoshang | sáng nay
明天 晚上 | míngtiān wǎnshang | tối mai
昨天 下午 | zuótiān xiàwǔ | chiều hôm qua
星期天 中午 | xīngqītiān zhōngwǔ | trưa chủ nhật
这个 星期六 早上 | zhège xīngqīliù zǎoshang | sáng thứ 7 này
不 想 | bù xiǎng | không muốn
一 杯 咖啡 | yì bēi kāfēi | 1 ly cà phê
一 杯 奶茶 | yì bēi nǎichá | 1 ly trà sữa
两 杯 奶茶 | liǎng bēi nǎichá | 2 ly trà sữa
两 个 杯子 | liǎng ge bēizi | 2 cái ly
这个 商店 | zhège shāngdiàn | cửa hàng này
你 的 商店 | nǐ de shāngdiàn | cửa hàng của bạn`, cau:`
今天 早上 你 想 吃 什么 ？ | Jīntiān zǎoshang nǐ xiǎng chī shénme? | Sáng nay em muốn ăn gì?
今天 下午 你 想 喝 什么 ？ 我 请 你 。 | Jīntiān xiàwǔ nǐ xiǎng hē shénme? Wǒ qǐng nǐ. | Chiều nay bạn muốn uống gì? Tôi mời.
你 吃 过 饺子 吗 ？ | Nǐ chī guo jiǎozi ma? | Bạn đã từng ăn sủi cảo chưa?
我 吃 过 了 。 | Wǒ chī guo le. | Tôi đã ăn rồi.
我 没 吃 过 。 | Wǒ méi chī guo. | Tôi chưa từng ăn.
明天 早上 我 想 吃 一 个 面包 。 | Míngtiān zǎoshang wǒ xiǎng chī yí ge miànbāo. | Sáng mai tôi muốn ăn 1 cái bánh mì.
我 想 买 一 个 包子 和 一 杯 奶茶 。 | Wǒ xiǎng mǎi yí ge bāozi hé yì bēi nǎichá. | Tôi muốn mua 1 cái bánh bao và 1 ly trà sữa.
今天 中午 我 不 想 吃 米饭 ， 我们 吃 高楼面 吧 。 | Jīntiān zhōngwǔ wǒ bù xiǎng chī mǐfàn, wǒmen chī gāolóumiàn ba. | Trưa nay tôi không muốn ăn cơm, mình ăn cao lầu đi.
下午 我们 喝 奶茶 吧 。 | Xiàwǔ wǒmen hē nǎichá ba. | Chiều mình uống trà sữa đi.
明天 早上 我 不 想 吃 面包 。 | Míngtiān zǎoshang wǒ bù xiǎng chī miànbāo. | Sáng mai tôi không muốn ăn bánh mì.
一 杯 咖啡 多少 钱 ？ | yì bēi kāfēi duōshao qián? | 1 ly cà phê bao nhiêu tiền?
一共 多少 钱 ？ | Yígòng duōshao qián? | Tổng cộng bao nhiêu tiền?`},
{id:'hsk1-bai-9', nhom:'HSK 1', ten:"Bài 9: Bạn làm việc ở đâu?", tu:`
猫 | māo | con mèo
狗 | gǒu | con chó
只 | zhī | con (lượng từ cho mèo, chó)
这儿 | zhèr | ở đây
那儿 | nàr | ở đó
在 | zài | ở, đang
椅子 | yǐzi | cái ghế
把 | bǎ | cái (lượng từ cho vật có tay cầm)
桌子 | zhuōzi | cái bàn
张 | zhāng | cái, tờ (lượng từ cho vật có mặt phẳng)
下面 | xiàmiàn | bên dưới
上面 | shàngmiàn | bên trên
里面 | lǐmiàn | bên trong
外面 | wàimiàn | bên ngoài
前面 | qiánmiàn | phía trước
后面 | hòumiàn | phía sau
左边 | zuǒbian | bên trái
右边 | yòubian | bên phải
远 | yuǎn | xa
近 | jìn | gần
医院 | yīyuàn | bệnh viện
医生 | yīshēng | bác sĩ
看病 | kànbìng | khám bệnh
工作 | gōngzuò | làm việc, công việc
电脑 | diànnǎo | máy tính
当 | dāng | làm, đảm nhận`, cum:`
小 狗 | xiǎo gǒu | chó con
小 猫 | xiǎo māo | mèo con
很 小 | hěn xiǎo | rất nhỏ
在 哪儿 | zài nǎr | ở đâu
在 这儿 | zài zhèr | ở đây
在 那儿 | zài nàr | ở đó
一 把 椅子 | yì bǎ yǐzi | 1 cái ghế
我 的 椅子 | wǒ de yǐzi | ghế của tôi
小 椅子 | xiǎo yǐzi | ghế nhỏ
没有 椅子 | méiyǒu yǐzi | không có ghế
一 张 桌子 | yì Zhāng zhuōzi | 1 cái bàn
去 买 桌子 | qù mǎi zhuōzi | đi mua bàn
椅子 下面 | yǐzi xiàmiàn | dưới cái ghế
桌子 上面 | zhuōzi shàngmiàn | trên cái bàn
书 里 | shū li | trong sách
我 前面 的 人 | wǒ qiánmiàn de rén | người phía trước tôi`, cau:`
小 猫 在 哪儿 ？ | Xiǎo māo zài nǎr? | Con mèo con ở đâu?
小 狗 在 哪儿 ？ | Xiǎo gǒu zài nǎr? | Con chó con ở đâu?
我 在 学校 ， 我 朋友 也 在 学校 。 | Wǒ zài xuéxiào, wǒ péngyou yě zài xuéxiào. | Tôi ở trường, bạn tôi cũng ở trường.
请问 ， 医院 在 哪儿 ？ | Qǐngwèn, yīyuàn zài nǎr? | Cho hỏi, bệnh viện ở đâu?
他 儿子 是 医生 。 | Tā érzi shì yīshēng. | Con trai ông ấy là bác sĩ.
我 不 是 医生 。 | Wǒ bú shì yīshēng. | Tôi không phải là bác sĩ.
他 去 看病 了 。 | Tā qù kànbìng le. | Anh ấy đi khám bệnh rồi.
你 在 哪儿 工作 ？ | Nǐ zài nǎr gōngzuò? | Bạn làm việc ở đâu?
你 做 什么 工作 ？ | Nǐ zuò shénme gōngzuò? | Bạn làm công việc gì?
我 儿子 在 医院 工作 。 | Wǒ érzi zài yīyuàn gōngzuò. | Con trai tôi làm việc ở bệnh viện.
我 在 学校 工作 。 | Wǒ zài xuéxiào gōngzuò. | Tôi làm việc ở trường học.
我 爸爸 是 医生 ， 他 在 医院 工作 。 | Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò. | Ba tôi là bác sĩ, ông làm việc ở bệnh viện.
我 的 小 猫 呢 ？ | Wǒ de xiǎo māo ne? | Con mèo con của tôi ở đâu rồi?
我 的 椅子 呢 ？ | Wǒ de yǐzi ne? | Cái ghế của tôi đâu rồi?
我 的 杯子 呢 ？ | Wǒ de bēizi ne? | Cái ly của tôi đâu rồi?
他 在 哪儿 呢 ？ | Tā zài nǎr ne? | Anh ấy đang ở đâu vậy?
椅子 下面 的 狗 是 你 的 吗 ？ | Yǐzi xiàmiàn de gǒu shì nǐ de ma? | Con chó dưới cái ghế là chó của bạn hả?
桌子 上 的 汉语 书 是 你 的 吗 ？ | Zhuōzi shang de Hànyǔ shū shì nǐ de ma? | Sách tiếng Trung trên bàn là của bạn hả?
我 家 有 两 只 猫 。 | Wǒ jiā yǒu liǎng zhī māo. | Nhà tôi có 2 con mèo.
我 在 这儿 ， 你 在 哪儿 ？ | Wǒ zài zhèr, nǐ zài nǎr? | Tôi ở đây. Em ở đâu?
我 的 狗 在 桌子 下面 。 | Wǒ de gǒu zài zhuōzi xiàmiàn. | Con chó của tôi dưới bàn.
你 的 汉语 书 在 桌子 上 。 | Nǐ de Hànyǔ shū zài zhuōzi shang. | Sách tiếng Trung của bạn ở trên bàn.
你 的 咖啡 在 桌子 上 。 | Nǐ de kāfēi zài zhuōzi shang. | Cà phê của bạn ở trên bàn.
你 在 哪儿 买 的 咖啡 ？ | Nǐ zài nǎr mǎi de kāfēi? | Bạn mua cà phê ở đâu vậy?
这个 面包 很 好吃 ， 你 在 哪儿 买 的 ？ | Zhège miànbāo hěn hǎochī, nǐ zài nǎr mǎi de? | Bánh mì này ngon quá, bạn mua ở đâu vậy?
你 是 哪儿 的 人 ？ | Nǐ shì nǎr de rén? | Bạn là người ở đâu?
我 爸爸 在 学校 工作 。 | Wǒ bàba zài xuéxiào gōngzuò. | Bố tôi làm việc ở trường.
我 哥哥 在 医院 工作 。 | Wǒ gēge zài yīyuàn gōngzuò. | Anh trai tôi làm việc ở bệnh viện.
他 女儿 在 广南 大学 工作 ， 她 是 英语 老师 。 | Tā nǚ'ér zài Guǎngnán dàxué gōngzuò, tā shì Yīngyǔ lǎoshī. | Con gái anh ấy làm việc ở Đại học Quảng Nam, cô ấy là giáo viên tiếng Anh.
昨天 早上 我 不 在 家 。 | Zuótiān zǎoshang wǒ bú zài jiā. | Sáng hôm qua tôi không có ở nhà.
桌子 上 的 那 只 猫 是 我 的 。 | Zhuōzi shang de nà zhī māo shì wǒ de. | Con mèo ở trên bàn kia là mèo của tôi.
我 想 买 两 把 椅子 和 一 张 桌子 。 | Wǒ xiǎng mǎi liǎng bǎ yǐzi hé yì Zhāng zhuōzi. | Tôi muốn mua 2 cái ghế và 1 cái bàn.
这 杯 奶茶 很 好喝 ， 你 是 在 那儿 买 的 吗 ？ | Zhè bēi nǎichá hěn hǎohē, nǐ shì zài nàr mǎi de ma? | Ly trà sữa này rất ngon, bạn mua ở chỗ kia hả?`},
{id:'hsk1-bai-10', nhom:'HSK 1', ten:"Bài 10: Tôi có thể ngồi đây không?", tu:`
台 | tái | cái (lượng từ cho máy móc)
笔记本电脑 | bǐjìběn diànnǎo | laptop
坐 | zuò | ngồi
能 | néng | có thể`, cum:`
一 台 电脑 | yì tái diànnǎo | 1 cái máy tính
学校 前面 | xuéxiào qiánmiàn | phía trước trường
前面 的 学校 | qiánmiàn de xuéxiào | trường phía trước`, cau:`
我 能 坐 在 这儿 吗 ？ | Wǒ néng zuò zài zhèr ma? | Tôi có thể ngồi chỗ này được không?
这儿 没有 人 坐 。 | Zhèr méiyǒu rén zuò. | Chỗ này không có ai ngồi.
这儿 有 人 坐 了 。 | Zhèr yǒu rén zuò le. | Chỗ này có người ngồi rồi.`},
{id:'hsk1-bai-11', nhom:'HSK 1', ten:"Bài 11: Bây giờ mấy giờ?", tu:`
早饭 | zǎofàn | bữa sáng
午饭 | wǔfàn | bữa trưa
晚饭 | wǎnfàn | bữa tối
起床 | qǐchuáng | thức dậy
床 | chuáng | cái giường
刷牙 | shuāyá | đánh răng
洗脸 | xǐliǎn | rửa mặt
刷 | shuā | chà, cọ rửa
洗 | xǐ | rửa, giặt (dùng nước làm sạch)
上班 | shàngbān | đi làm
下班 | xiàbān | tan làm
上课 | shàngkè | đi học, lên lớp
下课 | xiàkè | tan học
回家 | huíjiā | về nhà
回来 | huílái | trở về
洗澡 | xǐzǎo | tắm
看电影 | kàn diànyǐng | xem phim
电影院 | diànyǐngyuàn | rạp chiếu phim
睡觉 | shuìjiào | đi ngủ
然后 | ránhòu | sau đó
分 | fēn | phút; phân, chia
时间 | shíjiān | thời gian
开始 | kāishǐ | bắt đầu
小时 | xiǎoshí | tiếng đồng hồ
分钟 | fēnzhōng | phút (khoảng thời gian)
点钟 | diǎnzhōng | giờ đúng
刻 | kè | khắc (15 phút)
差 | chà | kém
现在 | xiànzài | bây giờ
时候 | shíhou | lúc, khi
什么时候 | shénme shíhou | khi nào
住 | zhù | sống, ở`, cum:`
吃 早饭 | chī zǎofàn | ăn sáng
吃 午饭 | chī wǔfàn | ăn trưa
吃 晚饭 | chī wǎnfàn | ăn tối
上 早班 | shàng zǎobān | đi làm ca sớm
上 汉语 课 | shàng Hànyǔ kè | đi học tiếng Trung
一 个 小时 | yí ge xiǎoshí | 1 tiếng
两 个 小时 | liǎng ge xiǎoshí | 2 tiếng
五 分钟 | wǔ fēnzhōng | 5 phút
三十 分钟 | sānshí fēnzhōng | 30 phút
七 点钟 | qī diǎnzhōng | 7 giờ đúng
一 刻 | yí kè | 15 phút
三 刻 | sān kè | 45 phút
差 十 分 十二 点 | chà shí fēn shí'èr diǎn | 12 giờ kém 10 (11 giờ 50)
一 个 半 小时 | yí ge bàn xiǎoshí | 1 tiếng rưỡi
八 点 前 | bā diǎn qián | trước 8 giờ
吃 早饭 前 | chī zǎofàn qián | trước khi ăn sáng
回家 后 | huíjiā hòu | sau khi về nhà
八 点 的 时候 | bā diǎn de shíhou | lúc 8 giờ
学 汉语 的 时候 | xué Hànyǔ de shíhou | lúc học tiếng Trung
你 来 我 家 的 时候 | nǐ lái wǒ jiā de shíhou | lúc bạn đến nhà tôi`, cau:`
现在 几 点 ？ | Xiànzài jǐ diǎn? | Bây giờ mấy giờ?
我 六 点 吃 早饭 。 | wǒ liù diǎn chī zǎofàn. | 6 giờ tôi ăn sáng.
八 点 前 我 吃 早饭 。 | Bā diǎn qián wǒ chī zǎofàn. | Trước 8 giờ tôi ăn sáng.
七 点 后 我 吃 晚饭 。 | Qī diǎn hòu wǒ chī wǎnfàn. | Sau 7 giờ tôi ăn tối.
你 什么时候 回国 ？ | Nǐ shénme shíhou huíguó? | Bạn khi nào về nước?
我 住 在 岘港 。 | Wǒ zhù zài Xiàngǎng. | Tôi sống ở Đà Nẵng.
我 在 岘港 住 三 天 。 | Wǒ zài Xiàngǎng zhù sān tiān. | Tôi ở Đà Nẵng 3 ngày.
你 想 在 北京 住 几 天 ？ | Nǐ xiǎng zài Běijīng zhù jǐ tiān? | Bạn muốn ở lại Bắc Kinh bao nhiêu ngày?`},
{id:'hsk1-bai-12', nhom:'HSK 1', ten:"Bài 12: Thời tiết hôm nay thế nào?", tu:`
天气 | tiānqì | thời tiết
晴天 | qíngtiān | trời nắng
阴天 | yīntiān | ngày âm u
阴 | yīn | âm u
多云 | duōyún | nhiều mây
下雨 | xiàyǔ | mưa
下雪 | xiàxuě | tuyết rơi
刮风 | guāfēng | gió thổi
刮 | guā | thổi
风 | fēng | gió
打雷 | dǎléi | sấm sét
热 | rè | nóng
冷 | lěng | lạnh
但是 | dànshì | nhưng
一起 | yìqǐ | cùng nhau
身体 | shēntǐ | sức khỏe, cơ thể
爱 | ài | yêu
喜欢 | xǐhuan | thích
最 | zuì | nhất
水果 | shuǐguǒ | trái cây
香蕉 | xiāngjiāo | chuối
苹果 | píngguǒ | táo
榴莲 | liúlián | sầu riêng
西瓜 | xīguā | dưa hấu
会 | huì | sẽ; biết`, cum:`
今天 天气 | jīntiān tiānqì | thời tiết hôm nay
下 大雨 | xià dàyǔ | mưa to
下 小雨 | xià xiǎoyǔ | mưa nhỏ
下 大雪 | xià dàxuě | tuyết lớn
下 小雪 | xià xiǎoxuě | tuyết nhỏ
太 热 了 | tài rè le | nóng quá
太 冷 了 | tài lěng le | lạnh quá
不 太 热 | bú tài rè | không nóng lắm
不 太 冷 | bú tài lěng | không lạnh lắm
喜欢 的 人 | xǐhuan de rén | người mình thích
多 吃 | duō chī | ăn nhiều
少 吃 | shǎo chī | ăn ít
多 喝 | duō hē | uống nhiều
少 喝 | shǎo hē | uống ít`, cau:`
今天 天气 很 好 。 | Jīntiān tiānqì hěn hǎo. | Thời tiết hôm nay rất đẹp.
昨天 天气 也 很 好 。 | Zuótiān tiānqì yě hěn hǎo. | Thời tiết hôm qua cũng rất đẹp.
今天 天气 怎么样 ？ | Jīntiān tiānqì zěnmeyàng? | Thời tiết hôm nay như thế nào?
今天 是 晴天 。 | Jīntiān shì qíngtiān. | Hôm nay trời nắng.
今天 是 阴天 。 | Jīntiān shì yīntiān. | Hôm nay là ngày âm u.
昨天 不 太 热 ， 但是 今天 太 热 了 。 | Zuótiān bú tài rè, dànshì jīntiān tài rè le. | Hôm qua không nóng lắm nhưng hôm nay nóng quá.
我 和 朋友 一起 去 喝 咖啡 。 | Wǒ hé péngyou yìqǐ qù hē kāfēi. | Tôi và bạn bè cùng nhau đi uống cà phê.
我 不 喜欢 吃饭 ， 我 喜欢 吃 水果 。 | Wǒ bù xǐhuan chīfàn, wǒ xǐhuan chī shuǐguǒ. | Tôi không thích ăn cơm, tôi thích ăn trái cây.
你 最 爱 的 人 是 谁 ？ | Nǐ zuì ài de rén shì shéi? | Người bạn yêu nhất là ai?
我 最 爱 的 人 是 我 的 孩子 。 | Wǒ zuì ài de rén shì wǒ de háizi. | Người tôi yêu nhất là con của tôi.
我 很 喜欢 吃 水果 。 | Wǒ hěn xǐhuan chī shuǐguǒ. | Tôi rất thích ăn trái cây.
明天 会 下 大雨 。 | Míngtiān huì xià dàyǔ. | Mai trời sẽ mưa to.
他 会 来 吗 ？ | Tā huì lái ma? | Anh ấy sẽ đến chứ?
明天 不 会 下雨 。 | Míngtiān bú huì xiàyǔ. | Ngày mai sẽ không mưa.`},
{id:'hsk1-bai-13', nhom:'HSK 1', ten:"Bài 13: Tôi đang học tiếng Trung", tu:`
喂 | wéi | a lô (gọi điện); đọc wèi: này; cho ăn
小心 | xiǎoxīn | cẩn thận
学习 | xuéxí | học tập
电视 | diànshì | tivi
给 | gěi | cho
打电话 | dǎ diànhuà | gọi điện thoại
接 | jiē | nhận, nghe (điện thoại)
电话 | diànhuà | điện thoại bàn, điện thoại
手机 | shǒujī | điện thoại di động
号码 | hàomǎ | số, mã số
院子 | yuànzi | sân
玩 | wán | chơi
也 | yě | cũng`, cum:`
喂 狗 | wèi gǒu | cho chó ăn
喂 猫 | wèi māo | cho mèo ăn
也 是 | yě shì | cũng vậy
给 我 看 一下 | gěi wǒ kàn yíxià | cho tôi xem một chút
接 电话 | jiē diànhuà | nghe điện thoại
打 个 电话 | dǎ ge diànhuà | gọi một cuộc điện thoại
打 好 几 个 电话 | dǎ hǎo jǐ ge diànhuà | gọi điện rất nhiều lần
电话 号码 | diànhuà hàomǎ | số điện thoại`, cau:`
喂 ， 小心 ！ | Wèi, xiǎoxīn! | Này! Cẩn thận!
喂 ， 你 去 哪儿 呢 ？ | Wèi, nǐ qù nǎr ne? | Này, bạn đi đâu đấy?
喂 ， 你 好 。 | Wéi, nǐ hǎo. | A lô, xin chào.
喂 ， 请问 你 是 谁 ？ | Wéi, qǐngwèn nǐ shì shéi? | A lô, xin hỏi anh là ai?
我 天天 早晚 喂 猫 。 | Wǒ tiāntiān zǎowǎn wèi māo. | Tôi mỗi ngày sáng tối cho mèo ăn.
妈妈 在 院子 里 喂 狗 。 | Māma zài yuànzi li wèi gǒu. | Mẹ đang ở trong sân cho chó ăn.
她 在 喂 儿子 。 | Tā zài wèi érzi. | Cô ấy đang cho con trai ăn.
这 是 谁 啊 ？ | Zhè shì shéi a? | Đây là ai vậy?
今天 真 冷 啊 ！ | Jīntiān zhēn lěng a! | Hôm nay lạnh ghê đó!
啊 ， 你 也 在 这儿 啊 。 | A, nǐ yě zài zhèr a. | A, bạn cũng ở đây à.
你 几 点 睡觉 ？ | Nǐ jǐ diǎn shuìjiào? | Bạn mấy giờ ngủ?
我 晚上 十一 点 睡觉 。 | Wǒ wǎnshang shíyī diǎn shuìjiào. | Tôi ngủ lúc 11 giờ tối.
我 睡 八 个 小时 。 | Wǒ shuì bā ge xiǎoshí. | Tôi ngủ 8 tiếng.
你们 什么时候 睡觉 ？ | Nǐmen shénme shíhou shuìjiào? | Các bạn khi nào đi ngủ?
今天 老师 给 我们 买 了 奶茶 。 | Jīntiān lǎoshī gěi wǒmen mǎi le nǎichá. | Hôm nay cô giáo mua trà sữa cho chúng tôi.
从 中国 回来 的 时候 ， 爸爸 给 我 买 了 很 多 书 。 | Cóng Zhōngguó huílái de shíhou, bàba gěi wǒ mǎi le hěn duō shū. | Lúc đi Trung Quốc về, bố mua cho tôi rất nhiều sách.
昨天 我 给 妈妈 打电话 。 | Zuótiān wǒ gěi māma dǎ diànhuà. | Hôm qua tôi gọi điện cho mẹ.
昨天 我 给 妈妈 打电话 ， 但是 她 没 接 电话 。 | Zuótiān wǒ gěi māma dǎ diànhuà, dànshì tā méi jiē diànhuà. | Hôm qua tôi gọi điện cho mẹ nhưng mẹ không nghe.
昨天 我 给 妈妈 打 了 好 几 个 电话 ， 但是 她 没 接 。 | Zuótiān wǒ gěi māma dǎ le hǎo jǐ ge diànhuà, dànshì tā méi jiē. | Hôm qua tôi gọi cho mẹ rất nhiều lần nhưng mẹ không nghe.
你 的 电话 号码 是 多少 ？ | Nǐ de diànhuà hàomǎ shì duōshao? | Số điện thoại của bạn là bao nhiêu?
明天 来 我 家 玩 吧 。 | Míngtiān lái wǒ jiā wán ba. | Ngày mai đến nhà tôi chơi nhé.
给 我 看 这个 。 | Gěi wǒ kàn zhège. | Cho tôi xem cái này.
我 在 学 汉语 。 | Wǒ zài xué Hànyǔ. | Tôi đang học tiếng Trung.
我 在 做菜 。 | Wǒ zài zuòcài. | Tôi đang nấu ăn.
你 在 做 什么 ？ | Nǐ zài zuò shénme? | Bạn đang làm gì?
你 在 干吗 ？ | Nǐ zài gànmá? | Bạn đang làm gì thế?
我 想 请 她 去 玩 ， 但是 没有 她 的 电话 号码 。 | Wǒ xiǎng qǐng tā qù wán, dànshì méiyǒu tā de diànhuà hàomǎ. | Tôi muốn mời cô ấy đi chơi nhưng không có số điện thoại của cô ấy.
他 女朋友 是 中国人 ， 现在 他 在 学 做 中国 菜 。 | Tā nǚpéngyou shì Zhōngguórén, xiànzài tā zài xué zuò Zhōngguó cài. | Bạn gái anh ấy là người Trung Quốc, bây giờ anh ấy đang học nấu món Trung Quốc.
我 也 不 太 喜欢 苹果 ， 不 好吃 。 | Wǒ yě bú tài xǐhuan píngguǒ, bù hǎochī. | Tôi cũng không thích táo lắm, không ngon.
你 在 睡觉 吗 ？ 去 喝 杯 啤酒 吧 ， 今天 太 热 了 。 | Nǐ zài shuìjiào ma? Qù hē bēi píjiǔ ba, jīntiān tài rè le. | Đang ngủ hả? Đi uống ly bia đi, hôm nay nóng quá.`},
{id:'hsk1-bai-14', nhom:'HSK 1', ten:"Bài 14: Cô ấy đã mua nhiều quần áo", tu:`
平时 | píngshí | bình thường, ngày thường
瓶 | píng | chai, lọ (lượng từ)
和平 | hépíng | hòa bình
一些 | yìxiē | một vài, một ít
一点儿 | yìdiǎnr | một ít, một chút
先 | xiān | trước, đầu tiên
先生 | xiānsheng | tiên sinh, ông, ngài
看见 | kànjiàn | nhìn thấy
开 | kāi | mở; lái (xe)
关 | guān | đóng
门 | mén | cửa
开关 | kāiguān | công tắc
车 | chē | xe
辆 | liàng | chiếc (lượng từ của xe)
开车 | kāichē | lái xe (4 bánh trở lên)
衣服 | yīfu | quần áo
件 | jiàn | chiếc, cái (lượng từ của áo, sự việc)
要 | yào | muốn, cần, phải
票 | piào | vé, tem, phiếu
车票 | chēpiào | vé xe
电影票 | diànyǐngpiào | vé xem phim
漂亮 | piàoliang | xinh đẹp
帅 | shuài | đẹp trai
丑 | chǒu | xấu
又 | yòu | vừa... vừa...; lại
作者 | zuòzhě | tác giả
学者 | xuézhě | học giả
读者 | dúzhě | độc giả
有名 | yǒumíng | nổi tiếng
小说 | xiǎoshuō | tiểu thuyết
东 | dōng | đông
西 | xī | tây
南 | nán | nam
北 | běi | bắc
东西 | dōngxi | đồ, đồ vật
自行车 | zìxíngchē | xe đạp
摩托车 | mótuōchē | xe máy
汽车 | qìchē | xe ô tô
公共汽车 | gōnggòng qìchē | xe buýt
火车 | huǒchē | tàu hỏa
出租车 | chūzūchē | taxi
飞机 | fēijī | máy bay
骑 | qí | cưỡi, đi (xe đạp, xe máy)`, cum:`
开 门 | kāi mén | mở cửa
给 我 开 门 | gěi wǒ kāi mén | mở cửa cho tôi
关 门 | guān mén | đóng cửa
上 车 | shàng chē | lên xe
下 车 | xià chē | xuống xe
一 件 衣服 | yí jiàn yīfu | một chiếc áo
一 件 漂亮 的 衣服 | yí jiàn piàoliang de yīfu | một bộ quần áo đẹp
又 帅 又 有 钱 | yòu shuài yòu yǒu qián | vừa đẹp trai vừa có tiền`, cau:`
我 平时 喜欢 学习 汉语 。 | Wǒ píngshí xǐhuan xuéxí Hànyǔ. | Bình thường tôi thích học tiếng Trung.
你们 平时 喜欢 做 什么 ？ | Nǐmen píngshí xǐhuan zuò shénme? | Bình thường các bạn thích làm gì?
我们 爱 和平 。 | Wǒmen ài hépíng. | Chúng tôi yêu hòa bình.
今天 太 热 了 ， 现在 我 去 买 一些 水果 。 | Jīntiān tài rè le, xiànzài wǒ qù mǎi yìxiē shuǐguǒ. | Hôm nay nóng quá, bây giờ tôi đi mua một ít trái cây.
你 先 说 吧 。 | Nǐ xiān shuō ba. | Bạn nói trước đi.
我 先 去 。 | Wǒ xiān qù. | Tôi đi trước.
我 先 吃饭 ， 你 先 睡 吧 。 | Wǒ xiān chīfàn, nǐ xiān shuì ba. | Tôi ăn trước nhé, bạn ngủ trước đi.
他 先 给 我 打电话 。 | Tā xiān gěi wǒ dǎ diànhuà. | Anh ấy gọi điện cho tôi trước.
他 是 张 先生 。 | Tā shì Zhāng xiānsheng. | Ông ấy là ông Trương.
张 先生 在 家 吗 ？ | Zhāng xiānsheng zài jiā ma? | Ông Trương có nhà không?
谁 是 张 先生 ？ | Shéi shì Zhāng xiānsheng? | Ai là ông Trương?
你 看见 张 先生 了 吗 ？ | Nǐ kànjiàn Zhāng xiānsheng le ma? | Bạn có nhìn thấy ông Trương không?
我 看见 了 。 | Wǒ kànjiàn le. | Tôi thấy rồi.
我 看见 你 了 。 | Wǒ kànjiàn nǐ le. | Tôi nhìn thấy bạn rồi.
我 没 看见 。 | Wǒ méi kànjiàn. | Tôi không nhìn thấy.
开关 在 哪儿 ？ | Kāiguān zài nǎr? | Công tắc ở đâu?
这 是 我 的 车 ， 你 的 车 在 哪儿 ？ | Zhè shì wǒ de chē, nǐ de chē zài nǎr? | Đây là xe của tôi, xe của bạn ở đâu?
我 会 开车 ， 你 会 开车 吗 ？ | Wǒ huì kāichē, nǐ huì kāichē ma? | Tôi biết lái xe, bạn biết lái xe không?
我 不 会 开车 ， 我 在 学 开车 。 | Wǒ bú huì kāichē, wǒ zài xué kāichē. | Tôi không biết lái xe, tôi đang học lái xe.
今天 他 不 开车 。 | Jīntiān tā bù kāichē. | Hôm nay anh ấy không lái xe.
你 先 上 车 吧 。 | Nǐ xiān shàng chē ba. | Bạn lên xe trước đi.
我 在 这儿 下 车 。 | Wǒ zài zhèr xià chē. | Tôi xuống xe ở đây.
你 什么时候 回来 ？ | Nǐ shénme shíhou huílái? | Khi nào bạn trở về?
四十 分钟 后 回来 。 | Sìshí fēnzhōng hòu huílái. | Sau 40 phút nữa sẽ về.
这 是 我 的 衣服 。 | Zhè shì wǒ de yīfu. | Đây là quần áo của tôi.
我 去 商店 买 衣服 。 | Wǒ qù shāngdiàn mǎi yīfu. | Tôi đi cửa hàng mua quần áo.
这 件 衣服 很 大 ， 那 件 衣服 很 小 。 | Zhè jiàn yīfu hěn dà, nà jiàn yīfu hěn xiǎo. | Cái áo này rất to, chiếc áo kia rất nhỏ.
我 要 喝 水 ， 你 要 喝 水 吗 ？ | Wǒ yào hē shuǐ, nǐ yào hē shuǐ ma? | Tôi muốn uống nước, bạn muốn uống nước không?
现在 晚上 十 点 ， 我 要 回家 了 。 | Xiànzài wǎnshang shí diǎn, wǒ yào huíjiā le. | Bây giờ là 10 giờ tối, tôi phải về nhà rồi.
我 不 要 你 的 钱 。 | Wǒ bú yào nǐ de qián. | Tôi không cần tiền của bạn.
你 要 不 要 吃饭 ？ 不 要 ， 谢谢 你 。 | Nǐ yào bú yào chīfàn? Bú yào, xièxie nǐ. | Bạn có cần ăn cơm không? Không cần, cảm ơn bạn.
你 不 要 去 。 | Nǐ bú yào qù. | Bạn đừng đi.
我 要 买 车票 。 | Wǒ yào mǎi chēpiào. | Tôi muốn mua vé xe.
我 有 两 张 电影票 。 | Wǒ yǒu liǎng Zhāng diànyǐngpiào. | Mình có 2 vé xem phim.
你 的 女朋友 怎么样 ？ 她 很 漂亮 。 | Nǐ de nǚpéngyou zěnmeyàng? Tā hěn piàoliang. | Bạn gái bạn thế nào? Cô ấy rất xinh đẹp.
这 件 衣服 很 漂亮 。 | Zhè jiàn yīfu hěn piàoliang. | Bộ quần áo này rất đẹp.
你 的 男朋友 怎么样 ？ 他 很 帅 。 | Nǐ de nánpéngyou zěnmeyàng? Tā hěn shuài. | Bạn trai của bạn thế nào? Anh ấy rất đẹp trai.
他 又 帅 又 有 钱 。 | Tā yòu shuài yòu yǒu qián. | Anh ấy vừa đẹp trai vừa có tiền.
他 很 丑 ， 这 只 猫 不 丑 。 | Tā hěn chǒu, zhè zhī māo bù chǒu. | Anh ta rất xấu, con mèo này không xấu.
这 本 书 的 作者 很 有名 。 | Zhè běn shū de zuòzhě hěn yǒumíng. | Tác giả cuốn sách này rất nổi tiếng.
中国 有 很 多 学者 。 | Zhōngguó yǒu hěn duō xuézhě. | Trung Quốc có rất nhiều học giả.
这 本 小说 有 很 多 读者 。 | Zhè běn xiǎoshuō yǒu hěn duō dúzhě. | Cuốn tiểu thuyết này có rất nhiều độc giả.
你 爸妈 身体 好 吗 ？ | Nǐ bàmā shēntǐ hǎo ma? | Bố mẹ bạn khỏe không?
他们 都 很 好 。 | Tāmen dōu hěn hǎo. | Bọn họ đều rất khỏe.
爸爸 和 妈妈 都 喜欢 吃 苹果 。 | Bàba hé māma dōu xǐhuan chī píngguǒ. | Bố và mẹ đều thích ăn táo.
他们 都 不 来 。 | Tāmen dōu bù lái. | Tất cả bọn họ đều không đến.
他们 不 都 来 。 | Tāmen bù dōu lái. | Bọn họ không phải ai cũng đến.
我们 都 是 学生 。 | Wǒmen dōu shì xuésheng. | Chúng tôi đều là học sinh.
我们 都 不 是 学生 。 | Wǒmen dōu bú shì xuésheng. | Chúng tôi tất cả đều không phải là học sinh.
我们 不 都 是 学生 。 | Wǒmen bù dōu shì xuésheng. | Chúng tôi không phải tất cả đều là học sinh.
这个 东西 是 谁 的 ？ | Zhège dōngxi shì shéi de? | Đồ này của ai vậy?
这 件 衣服 是 谁 的 ？ | Zhè jiàn yīfu shì shéi de? | Bộ đồ này của ai vậy?
这 件 衣服 是 谁 给 你 买 的 ？ | Zhè jiàn yīfu shì shéi gěi nǐ mǎi de? | Bộ đồ này ai mua cho bạn vậy?
妈妈 给 我 买 了 一 件 漂亮 的 衣服 。 | Māma gěi wǒ mǎi le yí jiàn piàoliang de yīfu. | Mẹ mua cho tôi 1 bộ quần áo rất đẹp.
昨天 我 买 了 一些 苹果 。 | Zuótiān wǒ mǎi le yìxiē píngguǒ. | Hôm qua tôi đã mua 1 ít táo.
昨天 我 给 他 打 了 个 电话 。 | Zuótiān wǒ gěi tā dǎ le ge diànhuà. | Hôm qua tôi đã gọi cho anh ta 1 cuộc điện thoại.
昨天 去 喝 咖啡 的 时候 ， 我 看见 了 王 先生 。 | Zuótiān qù hē kāfēi de shíhou, wǒ kànjiàn le Wáng xiānsheng. | Hôm qua lúc đi uống cà phê tôi đã nhìn thấy ông Vương.
从 中国 回来 的 时候 ， 姐姐 给 我 买 了 很 多 漂亮 的 衣服 。 | Cóng Zhōngguó huílái de shíhou, jiějie gěi wǒ mǎi le hěn duō piàoliang de yīfu. | Lúc đi Trung Quốc về, chị gái đã mua cho tôi rất nhiều quần áo đẹp.
今天 早上 我 坐 公共汽车 来 公司 。 | Jīntiān zǎoshang wǒ zuò gōnggòng qìchē lái gōngsī. | Sáng nay tôi đi xe buýt đến công ty.
今天 晚上 我 骑 摩托车 去 上课 。 | Jīntiān wǎnshang wǒ qí mótuōchē qù shàngkè. | Tối nay tôi chạy xe máy đi học.
听说 你 明天 去 河内 ， 你 怎么 去 ？ | Tīngshuō nǐ míngtiān qù Hénèi, nǐ zěnme qù? | Nghe nói mai bạn đi Hà Nội, bạn đi bằng cái gì?
我 坐 飞机 。 | Wǒ zuò fēijī. | Tôi đi máy bay.`},
{id:'hsk1-bai-15', nhom:'HSK 1', ten:"Bài 15: Rất vui được quen bạn", tu:`
认识 | rènshi | quen biết
高 | gāo | cao
米 | mǐ | mét
高兴 | gāoxìng | vui mừng
出 | chū | ra, xuất
出去 | chūqù | đi ra (xa người nói)
出来 | chūlái | ra đây (gần người nói)
租 | zū | thuê, mướn
坐 | zuò | ngồi, đi (bằng xe, máy bay)`, cum:`
有 多 高 | yǒu duō gāo | cao bao nhiêu
打 出租车 | dǎ chūzūchē | gọi, bắt taxi`, cau:`
我 认识 他 ， 你 认识 他 吗 ？ | Wǒ rènshi tā, nǐ rènshi tā ma? | Tôi biết anh ấy, bạn biết anh ấy không?
我 不 认识 他 。 | Wǒ bú rènshi tā. | Tôi không biết anh ấy.
我 哥哥 很 高 。 | Wǒ gēge hěn gāo. | Anh trai tôi rất cao.
他 有 多 高 ？ | Tā yǒu duō gāo? | Anh ấy cao bao nhiêu?
他 有 一米八 高 。 | Tā yǒu yì mǐ bā gāo. | Anh ấy cao 1,8 m.
我 有 一米六五 高 。 | Wǒ yǒu yì mǐ liù wǔ gāo. | Tôi cao 1,65 m.
我 很 高兴 。 | Wǒ hěn gāoxìng. | Tôi rất vui mừng.
很 高兴 认识 你 。 | Hěn gāoxìng rènshi nǐ. | Rất vui được quen biết bạn.
认识 你 我 也 很 高兴 。 | Rènshi nǐ wǒ yě hěn gāoxìng. | Quen biết bạn tôi cũng rất vui.
我 出去 了 。 | Wǒ chūqù le. | Tôi đi ra ngoài rồi.
你 也 出来 吧 。 | Nǐ yě chūlái ba. | Bạn cũng ra đây đi.
这儿 有 出租车 吗 ？ | Zhèr yǒu chūzūchē ma? | Ở đây có xe taxi không?
我们 坐 出租车 吧 。 | Wǒmen zuò chūzūchē ba. | Chúng ta đi taxi nhé.
出租车 来 了 。 | Chūzūchē lái le. | Taxi đến rồi.
你 怎么 去 ？ | Nǐ zěnme qù? | Bạn đi bằng cách nào?
我 坐 出租车 。 | Wǒ zuò chūzūchē. | Tôi đi taxi.
你 帮 我 叫 出租车 吧 。 | Nǐ bāng wǒ jiào chūzūchē ba. | Bạn gọi xe taxi cho tôi nhé.
我 很 喜欢 汽车 。 | Wǒ hěn xǐhuan qìchē. | Tôi rất thích ô tô.
你 会 开车 吗 ？ | Nǐ huì kāichē ma? | Bạn biết lái ô tô chưa?`},
{id:'hsk2-bai-1', nhom:'HSK 2', ten:"Bài 1: Du lịch và vận động", tu:`
旅游 | lǚyóu | du lịch
旅行 | lǚxíng | lữ hành, du hành
觉得 | juéde | cảm thấy, thấy
最 | zuì | nhất
为什么 | wèishénme | tại sao
因为 | yīnwèi | bởi vì, tại vì
所以 | suǒyǐ | cho nên
运动 | yùndòng | vận động, môn thể thao
足球 | zúqiú | bóng đá
踢足球 | tī zúqiú | chơi đá bóng
一起 | yìqǐ | cùng nhau
乒乓球 | pīngpāngqiú | bóng bàn
篮球 | lánqiú | bóng rổ
排球 | páiqiú | bóng chuyền
羽毛球 | yǔmáoqiú | cầu lông
它 | tā | nó
游泳 | yóuyǒng | bơi lội
跑步 | pǎobù | chạy bộ
不要 | búyào | đừng, không cần
新 | xīn | mới
双 | shuāng | đôi (lượng từ)
眼睛 | yǎnjing | mắt
鼻子 | bízi | cái mũi
嘴巴 | zuǐba | cái miệng
耳朵 | ěrduo | cái tai
几 | jǐ | mấy (ước lượng)
多 | duō | hơn; nhiều`, cum:`
最 漂亮 | zuì piàoliang | đẹp nhất
最 好 | zuì hǎo | tốt nhất
最 忙 | zuì máng | bận nhất
最 好吃 | zuì hǎochī | ăn ngon nhất
最 贵 | zuì guì | đắt nhất
最 便宜 | zuì piányi | rẻ nhất
最 高兴 | zuì gāoxìng | vui mừng nhất
最 热 | zuì rè | nóng nhất
最 冷 | zuì lěng | lạnh nhất
最 容易 | zuì róngyì | dễ nhất
一起 去 | yìqǐ qù | cùng nhau đi
一起 来 | yìqǐ lái | cùng nhau đến
打 篮球 | dǎ lánqiú | đánh bóng rổ
不 想 | bù xiǎng | không muốn
新 家 | xīn jiā | nhà mới
新年 | xīnnián | năm mới
二十 几 岁 | èrshí jǐ suì | hai mươi mấy tuổi
五十 几 个 人 | wǔshí jǐ ge rén | năm mươi mấy người
几 个 人 | jǐ ge rén | mấy người
几 十 个 人 | jǐ shí ge rén | mấy chục người
几 十 本 书 | jǐ shí běn shū | mấy chục quyển sách
十 几 个 人 | shí jǐ ge rén | mười mấy người
两 个 多 月 | liǎng ge duō yuè | hơn 2 tháng
五 天 多 | wǔ tiān duō | hơn 5 ngày
五 年 多 | wǔ nián duō | hơn 5 năm
五 个 多 星期 | wǔ ge duō xīngqī | hơn 5 tuần
三十 多 个 人 | sānshí duō ge rén | hơn 30 người
十 多 年 | shí duō nián | hơn 10 năm (11, 12, 13... năm)
十 年 多 | shí nián duō | hơn 10 năm (10 năm và mấy tháng)`, cau:`
你 喜欢 去 旅游 吗 ？ | Nǐ xǐhuan qù lǚyóu ma? | Bạn thích đi du lịch không?
你 喜欢 去 哪儿 旅游 ？ | Nǐ xǐhuan qù nǎr lǚyóu? | Bạn thích đi đâu du lịch?
你 什么时候 去 中国 旅游 ？ | Nǐ shénme shíhou qù Zhōngguó lǚyóu? | Bạn khi nào đi Trung Quốc du lịch?
我 喜欢 去 北京 旅游 。 | Wǒ xǐhuan qù Běijīng lǚyóu. | Tôi thích đi Bắc Kinh du lịch.
这 件 衣服 太 漂亮 了 ， 你 觉得 怎么样 ？ | Zhè jiàn yīfu tài piàoliang le, nǐ juéde zěnmeyàng? | Bộ quần áo này đẹp quá, bạn cảm thấy như thế nào?
我 觉得 不 太 喜欢 。 | Wǒ juéde bú tài xǐhuan. | Tôi thấy không thích lắm.
我 最 爱 妈妈 。 | Wǒ zuì ài māma. | Tôi yêu mẹ nhất.
儿子 最 喜欢 吃 苹果 。 | Érzi zuì xǐhuan chī píngguǒ. | Con trai thích ăn táo nhất.
这 张 桌子 是 最 大 的 。 | Zhè Zhāng zhuōzi shì zuì dà de. | Cái bàn này là to nhất.
什么时候 去 北京 旅游 最 好 ？ | Shénme shíhou qù Běijīng lǚyóu zuì hǎo? | Khi nào đi Bắc Kinh du lịch là tốt nhất?
你 为什么 去 北京 ？ | Nǐ wèishénme qù Běijīng? | Tại sao bạn đi Bắc Kinh?
为什么 不 早 说 ？ | Wèishénme bù zǎo shuō? | Tại sao không nói sớm?
为什么 还 没 去 ？ | Wèishénme hái méi qù? | Tại sao vẫn chưa đi?
为什么 不 吃饭 ？ | Wèishénme bù chīfàn? | Tại sao không ăn cơm?
因为 我 不 想 说 。 | Yīnwèi wǒ bù xiǎng shuō. | Tại vì tôi không muốn nói.
因为 时间 还 早 。 | Yīnwèi shíjiān hái zǎo. | Bởi vì thời gian còn sớm.
你 喜欢 运动 吗 ？ | Nǐ xǐhuan yùndòng ma? | Bạn có thích vận động không?
你 喜欢 什么 运动 ？ | Nǐ xǐhuan shénme yùndòng? | Bạn thích môn thể thao nào?
你 最 喜欢 什么 运动 ？ | Nǐ zuì xǐhuan shénme yùndòng? | Bạn thích môn thể thao nào nhất?
我 想 出去 运动 ， 你 去 吗 ？ | Wǒ xiǎng chūqù yùndòng, nǐ qù ma? | Tôi muốn đi ra ngoài tập thể dục, bạn đi không?
我 最 喜欢 踢 足球 。 | Wǒ zuì xǐhuan tī zúqiú. | Tôi thích chơi đá bóng nhất.
我 想 和 你 一起 去 学校 。 | Wǒ xiǎng hé nǐ yìqǐ qù xuéxiào. | Tôi muốn đi tới trường với bạn.
我 想 和 爸妈 一起 吃饭 。 | Wǒ xiǎng hé bàmā yìqǐ chīfàn. | Tôi muốn ăn cơm cùng với bố mẹ.
因为 我 身体 不 太 好 ， 所以 昨天 没 上班 。 | Yīnwèi wǒ shēntǐ bú tài hǎo, suǒyǐ zuótiān méi shàngbān. | Bởi vì sức khỏe không tốt lắm, nên hôm qua tôi không đi làm.
你 不要 说 了 ， 我 不 想 听 。 | Nǐ búyào shuō le, wǒ bù xiǎng tīng. | Bạn đừng nói nữa, tôi không muốn nghe.
她 有 一 双 很 漂亮 的 眼睛 。 | Tā yǒu yì shuāng hěn piàoliang de yǎnjing. | Cô ấy có đôi mắt rất đẹp.`},
{id:'hsk2-bai-2', nhom:'HSK 2', ten:"Bài 2: Tôi dậy lúc 6 giờ mỗi ngày", tu:`
生病 | shēngbìng | bị bệnh, bị ốm
每 | měi | mỗi
跑步 | pǎobù | chạy bộ
药 | yào | thuốc
吃药 | chīyào | uống thuốc
住院 | zhùyuàn | nhập viện
出院 | chūyuàn | xuất viện
休息 | xiūxi | nghỉ ngơi
时间 | shíjiān | thời gian
忙 | máng | bận
有空 | yǒu kòng | rảnh
累 | lèi | mệt
重 | zhòng | nặng
公斤 | gōngjīn | ki-lô-gam
体重 | tǐzhòng | cân nặng
身高 | shēngāo | chiều cao`, cum:`
很 少 生病 | hěn shǎo shēngbìng | rất ít bị bệnh
每 天 | měi tiān | mỗi ngày
每 年 | měi nián | mỗi năm
每 个 月 | měi ge yuè | mỗi tháng
每 个 星期 | měi ge xīngqī | mỗi tuần
每 个 人 | měi ge rén | mỗi người
每 天 中午 | měi tiān zhōngwǔ | mỗi buổi trưa
没有 时间 | méiyǒu shíjiān | không có thời gian
有 时间 | yǒu shíjiān | có thời gian
没有 空 | méiyǒu kòng | không rảnh
去 医院 | qù yīyuàn | đi bệnh viện
见 医生 | jiàn yīshēng | gặp bác sĩ
身体 好 了 | shēntǐ hǎo le | sức khỏe tốt rồi`, cau:`
他 生病 了 。 | Tā shēngbìng le. | Anh ấy bị bệnh rồi.
你 生病 了 吗 ？ | Nǐ shēngbìng le ma? | Bạn bị bệnh rồi sao?
他 每 天 都 运动 ， 身体 很 好 ， 很 少 生病 。 | Tā měi tiān dōu yùndòng, shēntǐ hěn hǎo, hěn shǎo shēngbìng. | Anh ta mỗi ngày đều vận động, sức khỏe rất tốt, rất ít bị bệnh.
她 每 个 月 都 去 旅游 。 | Tā měi ge yuè dōu qù lǚyóu. | Cô ta mỗi tháng đều đi du lịch.
我 每 天 晚上 十一 点 睡觉 。 | Wǒ měi tiān wǎnshang shíyī diǎn shuìjiào. | Tôi mỗi tối 11 giờ đi ngủ.
我 每 天 早上 六 点 去 学校 。 | wǒ měi tiān zǎoshang liù diǎn qù xuéxiào. | 6 giờ sáng mỗi ngày tôi đến trường.
他 最 喜欢 跑步 ， 不 是 踢 足球 。 | Tā zuì xǐhuan pǎobù, bú shì tī zúqiú. | Anh ấy thích nhất là chạy bộ, không phải đá bóng.
每 天 早上 我 都 跑步 。 | Měi tiān zǎoshang wǒ dōu pǎobù. | Mỗi buổi sáng tôi đều chạy bộ.
因为 每 天 早上 我 都 跑步 ， 所以 我 身体 很 好 。 | Yīnwèi měi tiān zǎoshang wǒ dōu pǎobù, suǒyǐ wǒ shēntǐ hěn hǎo. | Bởi vì mỗi buổi sáng tôi đều chạy bộ nên sức khỏe rất tốt.
今天 我 很 忙 ， 没有 时间 休息 。 | Jīntiān wǒ hěn máng, méiyǒu shíjiān xiūxi. | Hôm nay tôi rất bận, không có thời gian nghỉ ngơi.
今天 我 很 累 。 | Jīntiān wǒ hěn lèi. | Hôm nay tôi rất mệt.
你 多 高 ？ 你 多 重 ？ | Nǐ duō gāo? Nǐ duō zhòng? | Bạn cao bao nhiêu? Nặng bao nhiêu?
我 一米六 ， 六十七 公斤 。 | Wǒ yì mǐ liù, liùshíqī gōngjīn. | Tôi cao 1,6 m, nặng 67 kg.`},
{id:'hsk2-bai-3', nhom:'HSK 2', ten:"Bài 3: Cái màu đỏ bên trái là của tôi", tu:`
手表 | shǒubiǎo | đồng hồ đeo tay
块 | kuài | cái, chiếc (đồng hồ); đồng (tiền)
千 | qiān | nghìn
报纸 | bàozhǐ | báo giấy
送 | sòng | tặng, đưa, tiễn
到 | dào | đến
一下 | yíxià | một chút, một lát
牛奶 | niúnǎi | sữa bò
房间 | fángjiān | phòng
丈夫 | zhàngfu | chồng
妻子 | qīzi | vợ
旁边 | pángbiān | bên cạnh
左边 | zuǒbian | bên trái
右边 | yòubian | bên phải
左手 | zuǒshǒu | tay trái
右手 | yòushǒu | tay phải
真 | zhēn | thật, quả là
颜色 | yánsè | màu sắc
粉色 | fěnsè | màu hồng
白色 | báisè | màu trắng
红色 | hóngsè | màu đỏ
黑色 | hēisè | màu đen
蓝色 | lánsè | màu xanh lam
绿色 | lǜsè | màu xanh lá`, cum:`
一 块 钱 | yí kuài qián | 1 tệ
十 块 钱 | shí kuài qián | 10 tệ
三千二百一十二 | sānqiān èrbǎi yīshí'èr | 3212
两千二百二十二 | liǎngqiān èrbǎi èrshí'èr | 2222
七千零七十五 | qīqiān líng qīshíwǔ | 7075
一 张 报纸 | yì Zhāng bàozhǐ | 1 tờ báo
看 报纸 | kàn bàozhǐ | đọc báo
今天 的 报纸 | jīntiān de bàozhǐ | báo hôm nay
网上 的 报纸 | wǎngshang de bàozhǐ | báo mạng
送 报纸 | sòng bàozhǐ | giao báo
送 报纸 的 人 | sòng bàozhǐ de rén | người đưa báo
送 礼物 | sòng lǐwù | tặng quà
送给 | sònggěi | tặng cho
送 你 回家 | sòng nǐ huíjiā | tiễn bạn về nhà
吃 一下 | chī yíxià | ăn một chút
休息 一下 | xiūxi yíxià | nghỉ một chút
等 一下 | děng yíxià | đợi một chút
介绍 一下 | jièshào yíxià | giới thiệu một chút
坐 一下 | zuò yíxià | ngồi một chút
找 一下 | zhǎo yíxià | tìm một chút
问 一下 | wèn yíxià | hỏi một chút
我 左边 的 人 | wǒ zuǒbian de rén | người bên trái tôi
我 左边 的 那个 人 | wǒ zuǒbian de nàge rén | người bên trái tôi kia
左边 的 房间 | zuǒbian de fángjiān | căn phòng bên trái
那个 白色 的 房间 | nàge báisè de fángjiān | căn phòng trắng kia
左边 的 那个 白色 房间 | zuǒbian de nàge báisè fángjiān | căn phòng màu trắng bên trái kia`, cau:`
左边 那个 红色 的 是 我 的 。 | Zuǒbian nàge hóngsè de shì wǒ de. | Cái màu đỏ bên trái kia là của tôi đó.
妈妈 给 我 买 了 一 块 新 手表 ， 我 很 喜欢 。 | Māma gěi wǒ mǎi le yí kuài xīn shǒubiǎo, wǒ hěn xǐhuan. | Mẹ mua cho tôi 1 cái đồng hồ mới, tôi rất thích.
你 看看 手表 ， 现在 是 几 点 了 ？ | Nǐ kànkan shǒubiǎo, xiànzài shì jǐ diǎn le? | Bạn xem đồng hồ, bây giờ là mấy giờ?
请 送 到 我 家 。 | Qǐng sòng dào wǒ jiā. | Xin gửi đến nhà tôi.
你 喜欢 看 报纸 吗 ？ | Nǐ xǐhuan kàn bàozhǐ ma? | Bạn thích đọc báo không?
我 想 说 一下 。 | Wǒ xiǎng shuō yíxià. | Tôi muốn nói một chút.
我 想 一下 。 | Wǒ xiǎng yíxià. | Tôi suy nghĩ một chút.
这 杯 牛奶 能 喝 吗 ？ | Zhè bēi niúnǎi néng hē ma? | Ly sữa này có thể uống không?
你 喜欢 喝 牛奶 吗 ？ | Nǐ xǐhuan hē niúnǎi ma? | Bạn có thích uống sữa bò không?
今天 真 热 ！ | Jīntiān zhēn rè! | Hôm nay thật nóng!
你 的 房间 真 漂亮 ！ | Nǐ de fángjiān zhēn piàoliang! | Phòng bạn thật là đẹp!
你 最 喜欢 什么 颜色 ？ | Nǐ zuì xǐhuan shénme yánsè? | Bạn thích nhất màu gì?
你 的 房间 是 什么 颜色 ？ | Nǐ de fángjiān shì shénme yánsè? | Phòng của bạn màu gì?
我 家 有 两 个 房间 ， 左边 的 是 我们 的 ， 右边 的 是 我 儿子 的 。 | Wǒ jiā yǒu liǎng ge fángjiān, zuǒbian de shì wǒmen de, yòubian de shì wǒ érzi de. | Nhà tôi có 2 căn phòng, phòng bên trái là của chúng tôi, căn phòng bên phải là của con trai tôi.
这 是 我 的 椅子 ， 旁边 的 是 小 王 的 。 | Zhè shì wǒ de yǐzi, pángbiān de shì Xiǎo Wáng de. | Đây là ghế của tôi, ghế bên cạnh là của Tiểu Vương.
这 是 我 送给 你 的 书 ， 一 本 是 英文 的 ， 一 本 是 中文 的 。 | Zhè shì wǒ sònggěi nǐ de shū, yì běn shì Yīngwén de, yì běn shì Zhōngwén de. | Đây là sách tôi tặng bạn, 1 quyển là tiếng Anh, 1 quyển là tiếng Trung.
我 最 喜欢 的 是 韩国 菜 ， 很 好吃 。 | Wǒ zuì xǐhuan de shì Hánguó cài, hěn hǎochī. | Tôi thích nhất là đồ ăn Hàn Quốc, rất ngon.
我 最 喜欢 白色 。 | Wǒ zuì xǐhuan báisè. | Tôi thích nhất màu trắng.
我 最 喜欢 的 是 白色 。 | Wǒ zuì xǐhuan de shì báisè. | Tôi thích nhất là màu trắng.`},
{id:'hsk2-bai-4', nhom:'HSK 2', ten:"Bài 4: Công việc này là anh ấy giới thiệu", tu:`
快乐 | kuàilè | vui vẻ
高兴 | gāoxìng | vui mừng
开心 | kāixīn | vui
非常 | fēicháng | rất, vô cùng
开始 | kāishǐ | bắt đầu
结束 | jiéshù | kết thúc
已经 | yǐjīng | đã
长 | cháng | dài
帮 | bāng | giúp, giúp đỡ`, cum:`
生日 快乐 | shēngrì kuàilè | chúc mừng sinh nhật
新年 快乐 | xīnnián kuàilè | chúc mừng năm mới
汉语 班 | Hànyǔ bān | lớp tiếng Trung
汉语 课 | Hànyǔ kè | tiết học tiếng Trung
很 长 | hěn cháng | rất dài
很 长 时间 | hěn cháng shíjiān | rất lâu
多 长 | duō cháng | dài bao nhiêu
多 长 时间 | duō cháng shíjiān | bao lâu
三 年 多 | sān nián duō | hơn 3 năm`, cau:`
今天 你 没 接 电话 ， 我 非常 不 高兴 。 | Jīntiān nǐ méi jiē diànhuà, wǒ fēicháng bù gāoxìng. | Hôm nay em không nghe điện thoại của tôi, tôi vô cùng không vui.
你 的 汉语 课 几 点 结束 ？ | Nǐ de Hànyǔ kè jǐ diǎn jiéshù? | Tiết học tiếng Trung của bạn mấy giờ kết thúc?
我 很 长 时间 没 去 看电影 了 。 | Wǒ hěn cháng shíjiān méi qù kàn diànyǐng le. | Rất lâu rồi tôi không đi xem phim.
你 学 汉语 学 了 多 长 时间 了 ？ | Nǐ xué Hànyǔ xué le duō cháng shíjiān le? | Bạn học tiếng Hán bao lâu rồi?
你 在 这个 公司 工作 多 长 时间 了 ？ | Nǐ zài zhège gōngsī gōngzuò duō cháng shíjiān le? | Bạn làm việc ở công ty này bao lâu rồi?
我 在 这个 公司 工作 已经 三 年 了 。 | Wǒ zài zhège gōngsī gōngzuò yǐjīng sān nián le. | Tôi đã làm ở công ty này được 3 năm rồi.
这个 工作 是 他 帮 我 介绍 的 。 | Zhège gōngzuò shì tā bāng wǒ jièshào de. | Công việc này là anh ta giúp tôi giới thiệu.
我 是 明天 去 岘港 玩 。 | Wǒ shì míngtiān qù Xiàngǎng wán. | Tôi ngày mai đi Đà Nẵng chơi.
他 是 在 那个 医院 工作 的 。 | Tā shì zài nàge yīyuàn gōngzuò de. | Anh ta làm việc ở bệnh viện kia á.
她 是 坐 飞机 来 北京 的 ， 然后 坐 出租车 回 这儿 。 | Tā shì zuò fēijī lái Běijīng de, ránhòu zuò chūzūchē huí zhèr. | Cô ấy đi máy bay đến Bắc Kinh, sau đó đi taxi về đây.
这个 菜 是 我 妈妈 做 的 ， 好吃 吗 ？ | Zhège cài shì wǒ māma zuò de, hǎochī ma? | Món này là mẹ tôi nấu đó, ngon không?
你 是 什么时候 开始 在 这儿 工作 的 ？ | Nǐ shì shénme shíhou kāishǐ zài zhèr gōngzuò de? | Bạn bắt đầu làm việc ở đây khi nào?`},
{id:'hsk2-bai-5', nhom:'HSK 2', ten:"Bài 5: Mua cái này đi", tu:`
外面 | wàimiàn | bên ngoài
国外 | guówài | nước ngoài
准备 | zhǔnbèi | chuẩn bị
就 | jiù | thì, thế thì
不错 | búcuò | không tệ, không tồi
鱼 | yú | cá
还是 | háishi | hay, hay là
考试 | kǎoshì | cuộc thi, bài kiểm tra
意思 | yìsi | nghĩa, ý nghĩa
可以 | kěyǐ | có thể
以后 | yǐhòu | sau này
以前 | yǐqián | trước đây
事 | shì | sự việc
对 | duì | đúng; đối với
有点儿 | yǒudiǎnr | hơi, có chút`, cum:`
学校 外 | xuéxiào wài | bên ngoài trường
准备 好 了 | zhǔnbèi hǎo le | chuẩn bị xong rồi
这个 还是 那个 | zhège háishi nàge | cái này hay cái kia
还 好 | hái hǎo | vẫn tốt, cũng tốt
还 可以 | hái kěyǐ | cũng tạm
什么 意思 | shénme yìsi | nghĩa là gì
有 意思 | yǒu yìsi | có ý nghĩa, thú vị
没 意思 | méi yìsi | không thú vị, chán`, cau:`
外面 很 冷 ， 房间 里 不 冷 。 | Wàimiàn hěn lěng, fángjiān li bù lěng. | Bên ngoài rất lạnh, bên trong phòng không lạnh.
外面 下 大雨 了 ， 我们 不要 出去 了 。 | Wàimiàn xià dàyǔ le, wǒmen búyào chūqù le. | Bên ngoài trời mưa to rồi, chúng ta đừng đi ra ngoài nữa.
书 外面 写 的 字 都 是 汉字 。 | Shū wàimiàn xiě de zì dōu shì Hànzì. | Chữ viết bên ngoài sách đều là chữ Hán.
你 准备 好 了 吗 ？ | Nǐ zhǔnbèi hǎo le ma? | Bạn đã chuẩn bị xong chưa?
我 准备 好 了 。 | Wǒ zhǔnbèi hǎo le. | Tôi chuẩn bị xong rồi.
我 还 没有 准备 好 。 | Wǒ hái méiyǒu zhǔnbèi hǎo. | Tôi vẫn chưa chuẩn bị xong.
我 在 准备 去 看 你 ， 你 出院 了 吗 ？ | Wǒ zài zhǔnbèi qù kàn nǐ, nǐ chūyuàn le ma? | Tôi đang chuẩn bị đi thăm bạn mà, bạn xuất viện rồi hả?
他们 准备 去 旅游 ， 他 在 准备 东西 。 | Tāmen zhǔnbèi qù lǚyóu, tā zài zhǔnbèi dōngxi. | Bọn họ chuẩn bị đi du lịch, anh ta đang chuẩn bị đồ.
你 不 想 去 ， 就 在 家 休息 吧 。 | Nǐ bù xiǎng qù, jiù zài jiā xiūxi ba. | Bạn không muốn đi, thế thì ở nhà nghỉ ngơi đi.
这儿 的 咖啡 不错 ， 就 喝 咖啡 吧 。 | Zhèr de kāfēi búcuò, jiù hē kāfēi ba. | Cà phê ở đây không tồi, thế thì uống cà phê đi.
你 爱 吃 鱼 ， 就 做 你 爱 吃 的 鱼 吧 。 | Nǐ ài chī yú, jiù zuò nǐ ài chī de yú ba. | Bạn thích ăn cá, thế thì nấu món cá bạn thích ăn đi.
你 不 是 喜欢 白色 吗 ？ 就 买 白色 的 杯子 吧 。 | Nǐ bú shì xǐhuan báisè ma? Jiù mǎi báisè de bēizi ba. | Bạn không phải thích màu trắng hả? Thế thì mua cái cốc màu trắng đi.
你 喜欢 吃 鱼 吗 ？ | Nǐ xǐhuan chī yú ma? | Bạn thích ăn cá không?
非常 喜欢 ， 我 妈妈 说 吃 鱼 很 好 。 | Fēicháng xǐhuan, wǒ māma shuō chī yú hěn hǎo. | Vô cùng thích, mẹ tôi nói ăn cá rất tốt.
你 喜欢 吃 什么 鱼 ？ | Nǐ xǐhuan chī shénme yú? | Bạn thích ăn cá gì?
我 什么 鱼 都 喜欢 。 | Wǒ shénme yú dōu xǐhuan. | Tôi cá gì cũng đều thích.
你 喜欢 这 件 还是 那 件 ？ | Nǐ xǐhuan zhè jiàn háishi nà jiàn? | Bạn thích chiếc này hay chiếc kia?
这 两 件 衣服 我 都 喜欢 。 | Zhè liǎng jiàn yīfu wǒ dōu xǐhuan. | Hai bộ đồ này tôi đều thích.
这 件 事 我 不 知道 。 | Zhè jiàn shì wǒ bù zhīdào. | Sự việc này tôi không biết.
他 对 我 很 好 。 | Tā duì wǒ hěn hǎo. | Anh ta đối với tôi rất tốt.
今天 有点儿 热 。 | Jīntiān yǒudiǎnr rè. | Hôm nay hơi nóng.`},
{id:'hsk2-bai-6', nhom:'HSK 2', ten:"Bài 6: Sao bạn không ăn nữa?", tu:`
门 | mén | cửa
羊肉 | yángròu | thịt dê, thịt cừu
经常 | jīngcháng | thường xuyên
怎么 | zěnme | sao, thế nào`, cum:`
`, cau:`
你 怎么 不 吃 了 ？ | Nǐ zěnme bù chī le? | Sao bạn không ăn nữa?`},
{id:'hsk2-bai-7', nhom:'HSK 2', ten:"Bài 7: Nhà bạn cách công ty xa không?", tu:`
教室 | jiàoshì | lớp học, phòng học
游泳 | yóuyǒng | bơi
机场 | jīchǎng | sân bay
过 | guò | đón mừng, ăn (lễ, tết); đọc guo: đã từng
过年 | guònián | ăn tết
过节 | guòjié | ăn lễ
走 | zǒu | đi (bằng hai chân)
走路 | zǒulù | đi bộ
离 | lí | cách (khoảng cách)
远 | yuǎn | xa
近 | jìn | gần
慢 | màn | chậm
快 | kuài | nhanh
到 | dào | đến`, cum:`
过 生日 | guò shēngrì | mừng sinh nhật
快 点儿 | kuài diǎnr | nhanh lên`, cau:`
你 去 过 机场 吗 ？ | Nǐ qù guo jīchǎng ma? | Bạn đã đi sân bay bao giờ chưa?
你 去 过 中国 吗 ？ | Nǐ qù guo Zhōngguó ma? | Bạn đã từng đi Trung Quốc chưa?
你 读 过 这 本 书 吗 ？ | Nǐ dú guo zhè běn shū ma? | Bạn đã đọc cuốn sách này chưa?
我 没 读 过 。 | Wǒ méi dú guo. | Tôi chưa từng đọc.
今天 你 怎么 走路 去 上班 ？ | Jīntiān nǐ zěnme zǒulù qù shàngbān? | Sao mà hôm nay bạn đi bộ đi làm?
我 家 离 公司 不 远 。 | Wǒ jiā lí gōngsī bù yuǎn. | Nhà tôi cách công ty không xa.
我 经常 回家 看看 。 | Wǒ jīngcháng huíjiā kànkan. | Tôi thường xuyên về thăm nhà.
我 家 离 公司 不 太 远 ， 我 经常 骑 自行车 上班 。 | Wǒ jiā lí gōngsī bú tài yuǎn, wǒ jīngcháng qí zìxíngchē shàngbān. | Nhà tôi cách công ty không quá xa, tôi thường xuyên đi xe đạp đi làm.
我 经常 去 游泳 。 | Wǒ jīngcháng qù yóuyǒng. | Tôi thường xuyên đi bơi.
今天 离 我 的 生日 还 有 一 个 星期 。 | Jīntiān lí wǒ de shēngrì hái yǒu yí ge xīngqī. | Hôm nay cách sinh nhật tôi 1 tuần.
从 我 家 到 岘港 ， 骑 摩托车 要 一 个 半 小时 。 | Cóng wǒ jiā dào Xiàngǎng, qí mótuōchē yào yí ge bàn xiǎoshí. | Từ nhà tôi đến Đà Nẵng, đi xe máy mất 1 tiếng rưỡi.
我 家 离 公司 不 远 ， 走路 五 分钟 就 到 了 。 | Wǒ jiā lí gōngsī bù yuǎn, zǒulù wǔ fēnzhōng jiù dào le. | Nhà tôi cách công ty không xa, đi bộ 5 phút thì tới rồi.`},
{id:'hsk2-bai-8', nhom:'HSK 2', ten:"Bài 8: Để tôi nghĩ kỹ rồi nói với bạn", tu:`
再 | zài | lại, nữa, hẵng (chưa xảy ra)
又 | yòu | lại (đã xảy ra)
让 | ràng | để, cho phép, bảo, khiến cho
告诉 | gàosu | bảo, báo, nói cho biết
等 | děng | đợi
找 | zhǎo | tìm kiếm
事情 | shìqing | sự việc
服务员 | fúwùyuán | nhân viên phục vụ
服务 | fúwù | phục vụ
白 | bái | trắng
黑 | hēi | đen
白天 | báitiān | ban ngày
别 | bié | đừng
帮助 | bāngzhù | giúp đỡ, sự giúp đỡ
贵 | guì | đắt
便宜 | piányi | rẻ
打开 | dǎkāi | mở ra
礼物 | lǐwù | quà
饭馆 | fànguǎn | nhà hàng, quán ăn`, cum:`
`, cau:`
让 我 想想 再 告诉 你 。 | Ràng wǒ xiǎngxiang zài gàosu nǐ. | Để tôi nghĩ kỹ rồi nói với bạn.
你 再 看看 这 本 书 吧 。 | Nǐ zài kànkan zhè běn shū ba. | Bạn đọc lại cuốn sách này đi.
你 明天 再 给 我 打电话 吧 。 | Nǐ míngtiān zài gěi wǒ dǎ diànhuà ba. | Ngày mai bạn hãy gọi điện cho tôi nhé.
我 明年 九 月 再 来 中国 学 汉语 。 | Wǒ míngnián jiǔ yuè zài lái Zhōngguó xué Hànyǔ. | Tôi tháng 9 sang năm sẽ lại đến Trung Quốc học tiếng Hán.
他 走 了 ， 五 点 再 回来 。 | Tā zǒu le, wǔ diǎn zài huílái. | Anh ấy đi rồi, năm giờ sẽ quay lại.
让 我 问 妈妈 。 | Ràng wǒ wèn māma. | Để tôi hỏi mẹ.
我 妈妈 不 让 我 去 。 | Wǒ māma bú ràng wǒ qù. | Mẹ tôi không cho phép tôi đi.
谁 让 你 来 的 ？ | Shéi ràng nǐ lái de? | Ai cho bạn đến?
他 考试 考 得 不 好 ， 所以 老师 不 让 他 回家 。 | Tā kǎoshì kǎo de bù hǎo, suǒyǐ lǎoshī bú ràng tā huíjiā. | Anh ta thi không tốt cho nên cô giáo không cho phép anh ta về nhà.
他 回来 的 时候 告诉 我 。 | Tā huílái de shíhou gàosu wǒ. | Khi nào anh ấy về thì báo với tôi.
你 回家 吧 ， 让 我 想 一下 。 | Nǐ huíjiā ba, ràng wǒ xiǎng yíxià. | Bạn về nhà đi, để tôi nghĩ một tí đã.
我 想 好 了 会 打电话 告诉 你 。 | Wǒ xiǎng hǎo le huì dǎ diànhuà gàosu nǐ. | Tôi nghĩ xong rồi sẽ gọi điện thoại nói với bạn.
明天 考试 了 ， 你 告诉 他 了 吗 ？ | Míngtiān kǎoshì le, nǐ gàosu tā le ma? | Ngày mai kiểm tra rồi, bạn đã nói với anh ấy chưa đấy?
谁 告诉 你 小 王 今天 不 上班 ？ | Shéi gàosu nǐ Xiǎo Wáng jīntiān bú shàngbān? | Ai nói cho bạn biết Tiểu Vương hôm nay không đi làm?
谁 告诉 你 这 件 事情 ？ | Shéi gàosu nǐ zhè jiàn shìqing? | Ai nói cho bạn biết sự việc này?
这 件 事情 不 是 我 告诉 他 的 。 | Zhè jiàn shìqing bú shì wǒ gàosu tā de. | Việc này không phải tôi nói cho anh ta.
你 等 我 一下 。 | Nǐ děng wǒ yíxià. | Bạn đợi tôi một chút.
老师 在 教室 里 等 你 呢 。 | Lǎoshī zài jiàoshì li děng nǐ ne. | Cô giáo đang đợi bạn trong lớp kìa.
不要 等 我 ， 你们 走 吧 。 | Búyào děng wǒ, nǐmen zǒu ba. | Đừng đợi tôi, các bạn đi đi.
这 份 礼物 等到 你 的 生日 再 打开 。 | Zhè fèn lǐwù děngdào nǐ de shēngrì zài dǎkāi. | Phần quà này đợi đến sinh nhật bạn hãy mở ra nhé.
你 在 找 什么 呢 ？ | Nǐ zài zhǎo shénme ne? | Bạn đang tìm cái gì đấy?
我 在 找 今天 早上 的 报纸 。 | Wǒ zài zhǎo jīntiān zǎoshang de bàozhǐ. | Tôi đang tìm báo của sáng hôm nay.
你 好 ， 我 找 李 老师 ， 她 在 这儿 吗 ？ | Nǐ hǎo, wǒ zhǎo Lǐ lǎoshī, tā zài zhèr ma? | Xin chào, tôi tìm cô giáo Lý, cô ấy có đây không?
听说 小 王 回国 了 ， 现在 在 找 工作 。 | Tīngshuō Xiǎo Wáng huíguó le, xiànzài zài zhǎo gōngzuò. | Nghe nói Tiểu Vương về nước rồi, bây giờ đang tìm việc.
我 也 不 知道 事情 是 怎么样 的 ， 可是 他们 说 不 回来 了 。 | Wǒ yě bù zhīdào shìqing shì zěnmeyàng de, kěshì tāmen shuō bù huílái le. | Tôi cũng không biết sự việc là như thế nào, nhưng bọn họ nói không quay lại nữa.
你 来 找 我 吗 ？ 有 什么 事情 吗 ？ | Nǐ lái zhǎo wǒ ma? Yǒu shénme shìqing ma? | Bạn đến tìm tôi hả? Có việc gì thế?
今天 他 家 里 有 事情 ， 所以 没 来 上课 。 | Jīntiān tā jiā li yǒu shìqing, suǒyǐ méi lái shàngkè. | Hôm nay trong nhà anh ấy có việc, cho nên không đến lớp học được.
这个 服务员 服务 很 好 ， 我 很 喜欢 。 | Zhège fúwùyuán fúwù hěn hǎo, wǒ hěn xǐhuan. | Nhân viên phục vụ này phục vụ rất tốt, tôi rất thích.
您 好 ， 我 是 服务员 ， 您 有 什么 事 要 我 帮 您 吗 ？ | Nín hǎo, wǒ shì fúwùyuán, nín yǒu shénme shì yào wǒ bāng nín ma? | Chào ngài, tôi là nhân viên phục vụ, ngài có việc gì muốn tôi giúp không?
他 儿子 在 这个 饭馆 做 服务员 。 | Tā érzi zài zhège fànguǎn zuò fúwùyuán. | Con trai của anh ấy đang ở nhà hàng này làm phục vụ.
等 我 下课 ， 我们 一起 去 看电影 ， 好 吗 ？ | Děng wǒ xiàkè, wǒmen yìqǐ qù kàn diànyǐng, hǎo ma? | Đợi tôi tan học, tụi mình cùng nhau đi xem phim được không?
到 你 的 生日 ， 爸爸 会 给 你 买 这 辆 车 ， 好 吗 ？ | Dào nǐ de shēngrì, bàba huì gěi nǐ mǎi zhè liàng chē, hǎo ma? | Đến sinh nhật của con, bố sẽ mua cho con chiếc xe này được không?
我们 坐 在 这儿 等 爸爸 下班 ， 好 吗 ？ | Wǒmen zuò zài zhèr děng bàba xiàbān, hǎo ma? | Tụi mình ngồi đây đợi bố tan làm được không?
下午 你 再 给 我 打电话 ， 好 吗 ？ | Xiàwǔ nǐ zài gěi wǒ dǎ diànhuà, hǎo ma? | Chiều nay bạn gọi điện thoại lại cho tôi được không?
再 吃 一点儿 。 | Zài chī yìdiǎnr. | Ăn thêm một chút đi.
七 月 又 到 了 。 | Qī yuè yòu dào le. | Tháng 7 lại đến rồi.
他 又 来 了 。 | Tā yòu lái le. | Anh ta lại đến nữa rồi.
明天 再 说 吧 。 | Míngtiān zài shuō ba. | Ngày mai hãy nói.
别 告诉 他 这 件 事情 。 | Bié gàosu tā zhè jiàn shìqing. | Đừng nói cho anh ấy biết chuyện này.
别 找 我 了 。 | Bié zhǎo wǒ le. | Đừng tìm tôi nữa.
别 等 我 了 。 | Bié děng wǒ le. | Đừng đợi tôi nữa.
让 我 来 。 | Ràng wǒ lái. | Để tôi (xung phong).
让 我 过 一下 。 | Ràng wǒ guò yíxià. | Để tôi qua một chút.
妈妈 让 我 去 买 一点儿 东西 。 | Māma ràng wǒ qù mǎi yìdiǎnr dōngxi. | Mẹ tôi bảo tôi đi mua một ít đồ.
工作 太 忙 了 ， 让 我 非常 累 。 | Gōngzuò tài máng le, ràng wǒ fēicháng lèi. | Công việc bận quá khiến cho tôi vô cùng mệt.`},
{id:'hsk2-bai-9', nhom:'HSK 2', ten:"Bài 9: Câu hỏi quá nhiều, tôi làm không xong", tu:`
错 | cuò | sai, nhầm
从 | cóng | từ
跳舞 | tiàowǔ | múa, khiêu vũ
第一 | dì yī | thứ nhất, đầu tiên
希望 | xīwàng | mong, hy vọng
问题 | wèntí | vấn đề, câu hỏi
欢迎 | huānyíng | hoan nghênh
光临 | guānglín | quang lâm, ghé thăm
上班 | shàngbān | đi làm
懂 | dǒng | hiểu, biết
轻 | qīng | nhẹ
重 | zhòng | nặng
完 | wán | xong, hết
题 | tí | câu hỏi, đề
看见 | kànjiàn | nhìn thấy (bằng mắt)
看到 | kàndào | nhìn thấy
听见 | tīngjiàn | nghe thấy
听到 | tīngdào | nghe thấy, nghe được
找到 | zhǎodào | tìm thấy
买到 | mǎidào | mua được
听懂 | tīngdǒng | nghe hiểu`, cum:`
第一 个 人 | dì yī ge rén | người đầu tiên
第一 份 工作 | dì yī fèn gōngzuò | công việc đầu tiên
第一 次 | dì yī cì | lần đầu tiên
欢迎 光临 | huānyíng guānglín | chào mừng quý khách
吃完 饭 | chīwán fàn | ăn cơm xong
没 吃完 饭 | méi chīwán fàn | ăn cơm chưa xong
没 听懂 | méi tīngdǒng | nghe không hiểu
考完 试 了 | kǎowán shì le | thi xong rồi
没 考完 试 | méi kǎowán shì | thi chưa xong
没 看见 | méi kànjiàn | không nhìn thấy
没 听见 | méi tīngjiàn | không nghe thấy
没 找到 | méi zhǎodào | không tìm thấy
没 买到 | méi mǎidào | không mua được
写完 | xiěwán | viết xong
没 写完 | méi xiěwán | chưa viết xong
没 说完 | méi shuōwán | chưa nói xong`, cau:`
怎么 还 没有 人 来 ？ 你 是 不 是 说错 时间 了 ？ | Zěnme hái méiyǒu rén lái? Nǐ shì bú shì shuōcuò shíjiān le? | Tại sao vẫn chưa có người đến, bạn có phải nói nhầm thời gian rồi không?
你 读错 了 ， 那 是 “ 找 ” ， 不 是 “ 我 ” 。 | Nǐ dúcuò le, nà shì "zhǎo", bú shì "wǒ". | Bạn đọc sai rồi, đó là "tìm" không phải "tôi".
你 打错 了 ， 我 不 是 张 东 。 | Nǐ dǎcuò le, wǒ bú shì Zhāng dōng. | Bạn gọi nhầm rồi, tôi không phải Trương Đông.
他 从 八 岁 开始 踢 足球 了 。 | Tā cóng bā suì kāishǐ tī zúqiú le. | Anh ta từ 8 tuổi đã bắt đầu chơi đá bóng rồi.
我 从小 就 喜欢 学习 中文 了 。 | Wǒ cóngxiǎo jiù xǐhuan xuéxí Zhōngwén le. | Tôi từ nhỏ đã thích học tiếng Trung rồi.
老师 说 从 下 个 星期三 开始 考试 。 | Lǎoshī shuō cóng xià ge xīngqīsān kāishǐ kǎoshì. | Cô giáo nói từ thứ tư tuần sau sẽ bắt đầu kiểm tra.
从 学校 到 我 家 有 一千 米 。 | Cóng xuéxiào dào wǒ jiā yǒu yìqiān mǐ. | Từ trường đến nhà tôi có 1000 mét.
从 八 点 到 十 点 我 很 忙 。 | Cóng bā diǎn dào shí diǎn wǒ hěn máng. | Từ 8 giờ đến 10 giờ tôi rất bận.
从 星期一 到 星期五 我 考试 。 | Cóng xīngqīyī dào xīngqīwǔ wǒ kǎoshì. | Từ thứ 2 đến thứ 6 tôi thi.
他 女儿 很 喜欢 跳舞 ， 从 五 岁 就 开始 一 个 人 学习 了 。 | Tā nǚ'ér hěn xǐhuan tiàowǔ, cóng wǔ suì jiù kāishǐ yí ge rén xuéxí le. | Con gái anh ta rất thích khiêu vũ, từ 5 tuổi thì bắt đầu tự học rồi.
我 不 喜欢 跳舞 。 | Wǒ bù xǐhuan tiàowǔ. | Tôi không thích khiêu vũ.
我 希望 他 回来 跟 我 一起 过 生日 。 | Wǒ xīwàng tā huílái gēn wǒ yìqǐ guò shēngrì. | Tôi hy vọng anh ấy quay lại cùng tôi đón sinh nhật.
我 希望 爸妈 每 天 都 快乐 。 | Wǒ xīwàng bàmā měi tiān dōu kuàilè. | Tôi hy vọng ba mẹ mỗi ngày đều vui vẻ.
老师 ， 我 有 一 个 问题 。 | Lǎoshī, wǒ yǒu yí ge wèntí. | Cô giáo, tôi có 1 câu hỏi.
你 有 什么 问题 ？ 你 说 吧 。 | Nǐ yǒu shénme wèntí? Nǐ shuō ba. | Em có câu hỏi gì? Em nói đi.
今天 的 考试 题 太 难 了 ， 我 不 会 做 。 | Jīntiān de kǎoshì tí tài nán le, wǒ bú huì zuò. | Hôm nay câu hỏi kiểm tra khó quá, tôi không biết làm.
欢迎 你 来 我们 公司 工作 。 | Huānyíng nǐ lái wǒmen gōngsī gōngzuò. | Chào mừng bạn đến công ty chúng tôi làm việc.
你 回家 吧 ， 我 不 欢迎 你 来 。 | Nǐ huíjiā ba, wǒ bù huānyíng nǐ lái. | Bạn về nhà đi, tôi không hoan nghênh bạn đến.
这个 问题 你 懂 了 吗 ？ | Zhège wèntí nǐ dǒng le ma? | Câu hỏi này bạn hiểu chưa?
你 说 了 ， 我 还是 不 懂 。 | Nǐ shuō le, wǒ háishi bù dǒng. | Bạn nói rồi, tôi vẫn không hiểu.
你 说完 了 没有 ？ | Nǐ shuōwán le méiyǒu? | Bạn nói xong chưa?
今天 的 考试 题 很 多 ， 我 做 不 完 。 | Jīntiān de kǎoshì tí hěn duō, wǒ zuò bu wán. | Hôm nay câu hỏi kiểm tra rất nhiều, tôi làm không xong.
那 件 衣服 今天 我们 已经 卖完 了 。 | Nà jiàn yīfu jīntiān wǒmen yǐjīng màiwán le. | Bộ quần áo đó hôm nay chúng tôi đã bán hết rồi.
这 是 我 的 第一 份 工作 。 | Zhè shì wǒ de dì yī fèn gōngzuò. | Đây là công việc đầu tiên của tôi.
这 是 我 的 第一 个 女朋友 。 | Zhè shì wǒ de dì yī ge nǚpéngyou. | Đây là bạn gái đầu tiên của tôi.
这 是 我 第一 次 学习 中文 。 | Zhè shì wǒ dì yī cì xuéxí Zhōngwén. | Đây là lần đầu tiên tôi học tiếng Trung.`},
{id:'hsk2-bai-10', nhom:'HSK 2', ten:"Bài 10: Đừng tìm nữa, điện thoại ở trên bàn", tu:`
课 | kè | giờ học, môn, bài
帮助 | bāngzhù | giúp ích, giúp đỡ
别 | bié | đừng
哥哥 | gēge | anh trai
鸡蛋 | jīdàn | trứng gà
西瓜 | xīguā | dưa hấu
正在 | zhèngzài | đang
手机 | shǒujī | điện thoại di động
洗 | xǐ | giặt, rửa
鸡肉 | jīròu | thịt gà
鱼肉 | yúròu | thịt cá
羊肉 | yángròu | thịt dê, thịt cừu`, cum:`
`, cau:`
别 找 了 ， 手机 在 桌子 上 呢 。 | Bié zhǎo le, shǒujī zài zhuōzi shang ne. | Đừng tìm nữa, điện thoại ở trên bàn kìa.
今天 的 汉语 课 你 觉得 怎么样 ？ 难 不 难 ？ | Jīntiān de Hànyǔ kè nǐ juéde zěnmeyàng? Nán bù nán? | Giờ học tiếng Trung hôm nay bạn cảm thấy như thế nào? Khó không?
英语 课 还 可以 ， | Yīngyǔ kè hái kěyǐ, | Tiết học tiếng Anh còn tạm được,
汉语 课 老师 说 的 我 都 听 不 懂 ， 太 难 了 。 | Hànyǔ kè lǎoshī shuō de wǒ dōu tīng bu dǒng, tài nán le. | tiết học tiếng Trung cô giáo nói tôi đều nghe không hiểu, khó quá.
今天 我们 学到 第十 课 了 。 | Jīntiān wǒmen xuédào dì shí kè le. | Hôm nay chúng ta học đến bài số 10 rồi.
我 星期三 有 课 ， 不 能 跟 你 一起 去 看电影 。 | Wǒ xīngqīsān yǒu kè, bù néng gēn nǐ yìqǐ qù kàn diànyǐng. | Thứ 4 tôi có tiết học, không thể cùng bạn đi xem phim được.
今天 是 我 来 这个 公司 工作 的 第一 天 ， 希望 你们 多 帮助 我 。 | Jīntiān shì wǒ lái zhège gōngsī gōngzuò de dì yī tiān, xīwàng nǐmen duō bāngzhù wǒ. | Hôm nay là ngày đầu tiên tôi đến công ty này làm việc, hy vọng các bạn giúp đỡ tôi nhiều.
我 在 中国 的 时候 ， 我 的 中国 朋友 帮助 我 很 多 。 | Wǒ zài Zhōngguó de shíhou, wǒ de Zhōngguó péngyou bāngzhù wǒ hěn duō. | Lúc tôi ở Trung Quốc, các bạn Trung Quốc giúp đỡ tôi rất nhiều.
她 很 喜欢 吃 鸡蛋 ， 每 天 早上 都 吃 一 个 鸡蛋 。 | Tā hěn xǐhuan chī jīdàn, měi tiān zǎoshang dōu chī yí ge jīdàn. | Cô ấy rất thích ăn trứng gà, mỗi buổi sáng đều ăn 1 quả trứng.
你 喜欢 吃 鸡肉 、 鱼肉 ， 还是 羊肉 ？ | Nǐ xǐhuan chī jīròu, yúròu, háishi yángròu? | Bạn thích ăn thịt gà, thịt cá, hay là thịt dê?
很 多 人 都 不 知道 是 先 有 蛋 还是 先 有 鸡 。 | Hěn duō rén dōu bù zhīdào shì xiān yǒu dàn háishi xiān yǒu jī. | Rất nhiều người đều không biết là trứng có trước hay gà có trước.
生病 的 时候 ， 别 吃 太 多 西瓜 。 | Shēngbìng de shíhou, bié chī tài duō xīguā. | Lúc bị bệnh đừng ăn quá nhiều dưa hấu.
我们 正在 学习 ， 没有 时间 跟 你 玩 。 | Wǒmen zhèngzài xuéxí, méiyǒu shíjiān gēn nǐ wán. | Chúng tôi đang học, không có thời gian chơi với bạn.
他 回家 的 时候 ， 妈妈 正在 做饭 。 | Tā huíjiā de shíhou, māma zhèngzài zuòfàn. | Lúc anh ấy về nhà, mẹ đang nấu cơm.
别 玩 手机 了 ， 快 去 学习 吧 。 | Bié wán shǒujī le, kuài qù xuéxí ba. | Đừng chơi điện thoại nữa, nhanh đi học đi.`},
{id:'hsk2-bai-11', nhom:'HSK 2', ten:"Bài 11: Anh ấy hát rất hay", tu:`
唱歌 | chànggē | hát
首 | shǒu | bài (lượng từ của bài hát)
歌 | gē | bài hát
男 | nán | nam giới
女 | nǚ | nữ giới
孩子 | háizi | trẻ con, trẻ em
右边 | yòubian | bên phải
比 | bǐ | hơn (dùng so sánh)
便宜 | piányi | rẻ
说话 | shuōhuà | nói chuyện
话 | huà | lời nói
可能 | kěnéng | có thể, có lẽ
去年 | qùnián | năm ngoái
姓 | xìng | mang họ`, cum:`
`, cau:`
他 唱歌 唱 得 怎么样 ？ | Tā chànggē chàng de zěnmeyàng? | Anh ta hát như thế nào?
我 觉得 他 唱歌 很 好听 。 | Wǒ juéde tā chànggē hěn hǎotīng. | Tôi cảm thấy anh ta hát rất hay.
这 首 歌 很 好听 ， 我们 都 喜欢 。 | Zhè shǒu gē hěn hǎotīng, wǒmen dōu xǐhuan. | Bài hát này rất hay, chúng mình đều thích nó.
妈妈 在 跟 老师 说话 。 | Māma zài gēn lǎoshī shuōhuà. | Mẹ đang nói chuyện với cô giáo.`},
{id:'hsk2-bai-12', nhom:'HSK 2', ten:"Bài 12: Bạn mặc ít quá", tu:`
得 | de | trợ từ sau động từ, chỉ trình độ
妻子 | qīzi | vợ
雪 | xuě | tuyết
零 | líng | số 0
度 | dù | độ (nhiệt độ)
穿 | chuān | mặc, mang
进 | jìn | vào
弟弟 | dìdi | em trai
近 | jìn | gần`, cum:`
零下 十 度 | língxià shí dù | âm 10 độ
跳 得 很 好 | tiào de hěn hǎo | nhảy rất đẹp
跑 得 很 快 | pǎo de hěn kuài | chạy rất nhanh
说 得 很 好听 | shuō de hěn hǎotīng | nói rất hay
写 得 很 漂亮 | xiě de hěn piàoliang | viết rất đẹp
穿 得 太 少 | chuān de tài shǎo | mặc ít quá
吃 得 太 少 | chī de tài shǎo | ăn ít quá`, cau:`
让 我 想想 再 告诉 你 。 | Ràng wǒ xiǎngxiang zài gàosu nǐ. | Để tôi nghĩ tí rồi nói lại với bạn.
今天 是 星期天 ， 我 出去 运动 运动 。 | Jīntiān shì xīngqītiān, wǒ chūqù yùndòng yùndòng. | Hôm nay là chủ nhật, tôi ra ngoài vận động chút.
我 天天 都 上班 ， 太 累 了 。 | Wǒ tiāntiān dōu shàngbān, tài lèi le. | Tôi mỗi ngày đều đi làm, mệt quá.
我们 个个 都 喜欢 中国 菜 。 | Wǒmen gègè dōu xǐhuan Zhōngguó cài. | Chúng tôi ai cũng thích đồ ăn Trung Quốc.
考完 试 了 吗 ？ | Kǎowán shì le ma? | Thi xong chưa?
说完 了 吗 ？ | Shuōwán le ma? | Nói xong chưa?
他 唱 得 很 好听 。 | Tā chàng de hěn hǎotīng. | Anh ta hát rất hay.
他 汉字 写 得 很 美 。 | Tā Hànzì xiě de hěn měi. | Chữ Hán của anh ta viết rất đẹp.
学习 六 个 月 汉语 后 ， 他 说 得 太 好 了 。 | Xuéxí liù ge yuè Hànyǔ hòu, tā shuō de tài hǎo le. | Sau 6 tháng học tiếng Trung, anh ta nói tốt quá.
今天 妈妈 做饭 做 得 这么 多 ， 你 别 在 外面 吃 。 | Jīntiān māma zuòfàn zuò de zhème duō, nǐ bié zài wàimiàn chī. | Hôm nay mẹ nấu nhiều thế này, con đừng ăn ở ngoài.
北京 今天 太 冷 了 ， 零下 五 度 ， 你 穿 得 太 少 了 。 | Běijīng jīntiān tài lěng le, língxià wǔ dù, nǐ chuān de tài shǎo le. | Thời tiết Bắc Kinh hôm nay lạnh quá, âm 5 độ rồi, em mặc ít quá đó.
老师 说 得 太 快 了 ， 我 没 听懂 。 | Lǎoshī shuō de tài kuài le, wǒ méi tīngdǒng. | Cô giáo nói nhanh quá, em nghe không hiểu.
你 的 字 写 得 这么 小 ， 我 怎么 看 得 见 ？ | Nǐ de zì xiě de zhème xiǎo, wǒ zěnme kàn de jiàn? | Bạn viết chữ nhỏ thế này, tôi sao mà nhìn thấy?
他 比 我 高 。 | Tā bǐ wǒ gāo. | Anh ấy cao hơn tôi.
昨天 比 今天 热 。 | Zuótiān bǐ jīntiān rè. | Hôm qua nóng hơn hôm nay.
这个 商店 的 衣服 比 那个 商店 的 多 。 | Zhège shāngdiàn de yīfu bǐ nàge shāngdiàn de duō. | Đồ cửa hàng này nhiều hơn cửa hàng kia.
他 唱 得 比 我 好听 。 | Tā chàng de bǐ wǒ hǎotīng. | Anh ta hát hay hơn tôi.
他 唱歌 唱 得 比 我 好听 多 了 。 | Tā chànggē chàng de bǐ wǒ hǎotīng duō le. | Anh ta hát hay hơn tôi nhiều.
他 说 汉语 说 得 比 我 好 。 | Tā shuō Hànyǔ shuō de bǐ wǒ hǎo. | Anh ta nói tiếng Trung hay hơn tôi.
他 比 我 唱 得 好听 。 | Tā bǐ wǒ chàng de hǎotīng. | Anh ta hát hay hơn tôi (cách nói khác).`},
{id:'hsk3-bai-1', nhom:'HSK 3', ten:"Bài 1: Cuối tuần bạn có dự định gì?", tu:`
周末 | zhōumò | cuối tuần
打算 | dǎsuàn | kế hoạch, dự định
啊 | a | a, à (trợ từ)
跟 | gēn | cùng, với
一直 | yìzhí | suốt, liên tục
游戏 | yóuxì | trò chơi
作业 | zuòyè | bài tập về nhà
着急 | zháojí | lo lắng, sốt ruột
担心 | dānxīn | lo lắng
紧张 | jǐnzhāng | lo lắng, căng thẳng
复习 | fùxí | ôn tập
南方 | nánfāng | phương nam
北方 | běifāng | phương bắc
面包 | miànbāo | bánh mì
带 | dài | mang theo
地图 | dìtú | bản đồ
搬 | bān | dọn, dời
搬家 | bānjiā | chuyển nhà
周 | zhōu | tuần
末 | mò | cuối
礼拜 | lǐbài | tuần
礼拜天 | lǐbàitiān | chủ nhật
胖 | pàng | mập, béo
谈 | tán | nói về
早就 | zǎojiù | sớm đã`, cum:`
上 周 | shàng zhōu | tuần trước
这个 周末 | zhège zhōumò | cuối tuần này
玩 游戏 | wán yóuxì | chơi game
玩 电脑 游戏 | wán diànnǎo yóuxì | chơi game trên máy tính
做 作业 | zuò zuòyè | làm bài tập
谈 周末 打算 | tán zhōumò dǎsuàn | nói về kế hoạch cuối tuần
这个 时候 | zhège shíhou | lúc này
好 一些 | hǎo yìxiē | tốt hơn một chút
准备 去 旅游 | zhǔnbèi qù lǚyóu | chuẩn bị đi du lịch`, cau:`
周末 你 打算 做 什么 ？ | Zhōumò nǐ dǎsuàn zuò shénme? | Cuối tuần bạn dự định làm gì?
周末 我 打算 去 旅游 。 | Zhōumò wǒ dǎsuàn qù lǚyóu. | Cuối tuần tôi có kế hoạch đi du lịch.
这个 周末 我 打算 跟 家人 一起 去 旅游 。 | Zhège zhōumò wǒ dǎsuàn gēn jiārén yìqǐ qù lǚyóu. | Cuối tuần này tôi dự định đi du lịch với gia đình.
他 对 你 这么 不 好 ， 你 怎么 一直 喜欢 他 呢 ？ | Tā duì nǐ zhème bù hǎo, nǐ zěnme yìzhí xǐhuan tā ne? | Anh ta đối với bạn tệ như vậy, sao mà bạn thích anh ta suốt vậy?
这个 周末 我 打算 跟 朋友 一直 在 家 打 游戏 。 | Zhège zhōumò wǒ dǎsuàn gēn péngyou yìzhí zài jiā dǎ yóuxì. | Cuối tuần này tôi dự định với bạn tôi ở nhà suốt chơi game.
明天 有 一 个 考试 ， 我 非常 着急 。 | Míngtiān yǒu yí ge kǎoshì, wǒ fēicháng zháojí. | Ngày mai có 1 bài kiểm tra, tôi vô cùng lo lắng.
今天 太 热 了 ， 一 个 面包 也 不 想 吃 。 | Jīntiān tài rè le, yí ge miànbāo yě bù xiǎng chī. | Hôm nay nóng quá, 1 cái bánh mì cũng không muốn ăn.
我 现在 一 块 钱 也 没有 。 | Wǒ xiànzài yí kuài qián yě méiyǒu. | Tôi hiện tại 1 đồng cũng không có.
你 一点儿 也 不 胖 。 | Nǐ yìdiǎnr yě bú pàng. | Em 1 chút cũng không mập.
我 一 个 苹果 也 不 想 吃 。 | Wǒ yí ge píngguǒ yě bù xiǎng chī. | Tôi 1 quả táo cũng không muốn ăn.
昨天 他 一 件 衣服 都 没 买 。 | Zuótiān tā yí jiàn yīfu dōu méi mǎi. | Hôm qua anh ấy 1 bộ đồ đều không mua.
小 丽 一 杯 茶 也 没 喝 。 | Xiǎo Lì yì bēi chá yě méi hē. | Tiểu Lệ 1 ly trà cũng không uống.
手机 、 电脑 、 地图 ， 一 个 也 不 能 少 。 | Shǒujī, diànnǎo, dìtú, yí ge yě bù néng shǎo. | Điện thoại, máy tính, bản đồ, 1 cái cũng không thể thiếu.
我 一点儿 东西 也 不 想 吃 。 | Wǒ yìdiǎnr dōngxi yě bù xiǎng chī. | Tôi 1 chút đồ cũng không muốn ăn.
这个 星期 我 很 忙 ， 一点儿 时间 也 没有 。 | Zhège xīngqī wǒ hěn máng, yìdiǎnr shíjiān yě méiyǒu. | Tuần này tôi rất bận, 1 chút thời gian cũng không có.
今天 早上 我 一点儿 咖啡 都 没 喝 。 | Jīntiān zǎoshang wǒ yìdiǎnr kāfēi dōu méi hē. | Sáng nay 1 chút cà phê tôi đều không uống.
我 一点儿 钱 都 没 带 ， 所以 不 能 买 衣服 。 | Wǒ yìdiǎnr qián dōu méi dài, suǒyǐ bù néng mǎi yīfu. | Tôi 1 chút tiền cũng không mang, cho nên không thể mua quần áo.
他 一点儿 也 不 累 。 | Tā yìdiǎnr yě bú lèi. | Anh ta 1 chút cũng không mệt.
南方 一点儿 都 不 冷 。 | Nánfāng yìdiǎnr dōu bù lěng. | Phương nam 1 chút cũng không lạnh.
那个 地方 一点儿 也 不 远 。 | Nàge dìfang yìdiǎnr yě bù yuǎn. | Chỗ kia 1 chút cũng không xa.
你 怎么 一点儿 也 不 着急 ？ | Nǐ zěnme yìdiǎnr yě bù zháojí? | Sao mà bạn 1 chút cũng không lo lắng?
周末 你 有 什么 打算 ？ | Zhōumò nǐ yǒu shénme dǎsuàn? | Cuối tuần bạn có dự định gì?
我 早就 想 好 了 ， 请 你 吃饭 、 看电影 、 喝 咖啡 。 | Wǒ zǎojiù xiǎng hǎo le, qǐng nǐ chīfàn, kàn diànyǐng, hē kāfēi. | Tôi sớm đã nghĩ xong rồi, mời bạn ăn cơm, xem phim, uống cà phê.
是 啊 ， 我 已经 找 好 饭馆 了 ， 电影票 也 买 好 了 。 | Shì a, wǒ yǐjīng zhǎo hǎo fànguǎn le, diànyǐngpiào yě mǎi hǎo le. | Đúng vậy, tôi đã tìm được nhà hàng rồi, vé xem phim cũng đã mua rồi.
我 还 没 想 好 要 不 要 跟 你 一起 去 呢 。 | Wǒ hái méi xiǎng hǎo yào bú yào gēn nǐ yìqǐ qù ne. | Tôi còn chưa nghĩ xong có muốn đi cùng bạn không đây.
你 一直 玩 电脑 游戏 ， 作业 写完 了 吗 ？ | Nǐ yìzhí wán diànnǎo yóuxì, zuòyè xiěwán le ma? | Con chơi game trên máy tính suốt thế, bài tập đã viết xong chưa?
都 写完 了 。 | Dōu xiěwán le. | Đều viết xong rồi.
明天 不 是 有 考试 吗 ？ 你 怎么 一点儿 也 不 着急 ？ | Míngtiān bú shì yǒu kǎoshì ma? Nǐ zěnme yìdiǎnr yě bù zháojí? | Ngày mai không phải có kiểm tra sao? Sao con 1 chút cũng không lo lắng?
我 早就 复习 好 了 。 | Wǒ zǎojiù fùxí hǎo le. | Con đã sớm ôn tập tốt rồi.
那 也 不 能 一直 玩 啊 。 | Nà yě bù néng yìzhí wán a. | Thế cũng không thể chơi suốt thế chứ.
下 个 月 我 去 旅游 ， 你 能 跟 我 一起 去 吗 ？ | Xià ge yuè wǒ qù lǚyóu, nǐ néng gēn wǒ yìqǐ qù ma? | Tháng sau tôi đi du lịch, bạn có thể đi cùng tôi không?
我 还 没 想 好 呢 ， 你 觉得 哪儿 最 好玩儿 ？ | Wǒ hái méi xiǎng hǎo ne, nǐ juéde nǎr zuì hǎowánr? | Tôi còn chưa nghĩ xong, bạn cảm thấy chỗ nào chơi vui nhất?
南方 啊 ， 我们 去年 就 是 这个 时候 去 的 。 | Nánfāng a, wǒmen qùnián jiù shì zhège shíhou qù de. | Phía nam, chúng mình năm ngoái chính là đi vào lúc này.
南方 太 热 了 ， 北方 好 一些 ， 不 冷 也 不 热 。 | Nánfāng tài rè le, běifāng hǎo yìxiē, bù lěng yě bú rè. | Phía nam nóng quá, phía bắc tốt hơn 1 chút, không lạnh cũng không nóng.
水果 、 面包 、 茶 都 准备 好 了 ， 我们 还 带 什么 ？ | Shuǐguǒ, miànbāo, chá dōu zhǔnbèi hǎo le, wǒmen hái dài shénme? | Hoa quả, bánh mì, trà đều chuẩn bị xong rồi, chúng ta còn mang cái gì nữa?
这些 昨天 下午 我 就 准备 好 了 。 | Zhèxiē zuótiān xiàwǔ wǒ jiù zhǔnbèi hǎo le. | Những cái này chiều hôm qua tôi đã chuẩn bị xong rồi.
再 多 带 几 件 衣服 吧 。 | Zài duō dài jǐ jiàn yīfu ba. | Mang thêm mấy bộ quần áo đi.
我们 是 去 旅游 ， 不 是 搬家 ， 还是 少 带 一些 吧 。 | Wǒmen shì qù lǚyóu, bú shì bānjiā, háishi shǎo dài yìxiē ba. | Chúng ta là đi du lịch, không phải chuyển nhà, hay là mang ít đi.
你 怎么 又 不 高兴 了 ？ | Nǐ zěnme yòu bù gāoxìng le? | Sao bạn lại không vui nữa rồi?
你 工作 一直 忙 ， 一 次 电影 都 没 跟 我 一起 看 过 。 | Nǐ gōngzuò yìzhí máng, yí cì diànyǐng dōu méi gēn wǒ yìqǐ kàn guo. | Anh công việc bận suốt, chưa cùng em xem phim lần nào.`},
{id:'hsk3-bai-2', nhom:'HSK 3', ten:"Bài 2: Khi nào anh ấy quay về?", tu:`
腿 | tuǐ | chân
疼 | téng | đau, nhức
脚 | jiǎo | bàn chân
树 | shù | cây
容易 | róngyì | dễ, dễ dàng
难 | nán | khó, khó khăn
太太 | tàitai | bà, vợ
秘书 | mìshū | thư ký
经理 | jīnglǐ | giám đốc
办公室 | bàngōngshì | văn phòng
辆 | liàng | chiếc (lượng từ dùng cho xe)
楼 | lóu | tòa nhà, lầu
拿 | ná | cầm, lấy
把 | bǎ | lượng từ cho vật có cán cầm
伞 | sǎn | ô, dù
胖 | pàng | béo, mập
其实 | qíshí | thật ra
瘦 | shòu | gầy
条 | tiáo | lượng từ cho chân, quần, váy
只 | zhī | lượng từ cho bàn chân, con vật
办事 | bànshì | làm việc (đi giải quyết việc)
雨伞 | yǔsǎn | dù đi mưa
这样 | zhèyàng | như vậy`, cum:`
长 腿 | cháng tuǐ | chân dài
短 腿 | duǎn tuǐ | chân ngắn
左 腿 | zuǒ tuǐ | chân trái
右 腿 | yòu tuǐ | chân phải
左 脚 | zuǒ jiǎo | bàn chân trái
右 脚 | yòu jiǎo | bàn chân phải
一 只 脚 | yì zhī jiǎo | 1 bàn chân
腿 疼 | tuǐ téng | đau chân
脚 疼 | jiǎo téng | đau bàn chân
树 下 | shù xià | dưới cái cây
树 上 | shù shang | trên cái cây
大 树 | dà shù | cây to
很 容易 | hěn róngyì | rất dễ
容易 出 问题 | róngyì chū wèntí | dễ xảy ra vấn đề
容易 错 | róngyì cuò | dễ sai
难 事 | nán shì | chuyện khó
一点儿 也 不 难 | yìdiǎnr yě bù nán | không khó chút nào
上 楼 | shàng lóu | lên lầu
下 楼 | xià lóu | xuống lầu
楼 上 | lóu shang | trên lầu
楼 下 | lóu xià | dưới lầu
打 伞 | dǎ sǎn | che dù
一 把 伞 | yì bǎ sǎn | 1 cái dù
一 把 米 | yì bǎ mǐ | 1 nắm gạo
一 把 刀 | yì bǎ dāo | 1 con dao
帮 他 一 把 | bāng tā yì bǎ | giúp anh ấy 1 tay
下 山 的 路 上 | xià shān de lù shang | trên đường xuống núi`, cau:`
容易 喜欢 一 个 人 。 | Róngyì xǐhuan yí ge rén. | Dễ thích 1 người.
这个 字 容易 写 。 | Zhège zì róngyì xiě. | Chữ này dễ viết.
飞机票 很 难 买 。 | Fēijīpiào hěn nán mǎi. | Vé máy bay rất khó mua.
其实 他 已经 知道 了 。 | Qíshí tā yǐjīng zhīdào le. | Thật ra anh ấy đã biết rồi.
其实 我 不 想 去 。 | Qíshí wǒ bù xiǎng qù. | Thật ra tôi không muốn đi.
其实 我 听 不 懂 。 | Qíshí wǒ tīng bu dǒng. | Thật ra tôi nghe không hiểu.
其实 我 不 太 喜欢 他 。 | Qíshí wǒ bú tài xǐhuan tā. | Thật ra tôi không thích anh ấy lắm.
其实 人生 就 是 这样 。 | Qíshí rénshēng jiù shì zhèyàng. | Thật ra đời người chính là như vậy.
休息 一下 吧 。 | Xiūxi yíxià ba. | Nghỉ 1 lát đi.
怎么 了 ？ | Zěnme le? | Làm sao vậy?
现在 我 腿 也 疼 ， 脚 也 疼 。 | Xiànzài wǒ tuǐ yě téng, jiǎo yě téng. | Bây giờ chân tôi rất đau, bàn chân cũng đau.
好 啊 ， 那边 树 多 ， 我们 过去 坐 一下 吧 。 | Hǎo a, nàbiān shù duō, wǒmen guòqu zuò yíxià ba. | Được, đằng kia cây nhiều, chúng ta qua đó ngồi 1 chút đi.
上来 的 时候 我 怎么 没 觉得 这么 累 ？ | Shànglai de shíhou wǒ zěnme méi juéde zhème lèi? | Khi đi lên sao tôi không cảm thấy mệt như vậy?
上 山 容易 下 山 难 ， 你 不 知道 ？ | Shàng shān róngyì xià shān nán, nǐ bù zhīdào? | Lên núi thì dễ, xuống núi thì khó, bạn không biết à?
喂 ， 你 好 ！ 请问 周 明 在 吗 ？ | Wéi, nǐ hǎo! Qǐngwèn zhōu Míng zài ma? | A lô, xin chào! Cho hỏi có Chu Minh ở đây không?
周 经理 出去 了 ， 不 在 办公室 。 | Zhōu jīnglǐ chūqù le, bú zài bàngōngshì. | Giám đốc Chu đi ra ngoài rồi, không có ở văn phòng.
他 去 哪儿 了 ？ 什么时候 回来 ？ | Tā qù nǎr le? Shénme shíhou huílái? | Ông ấy đi đâu rồi? Khi nào trở về?
他 出去 办事 了 ， 下午 回来 。 | Tā chūqù bànshì le, xiàwǔ huílái. | Ông ấy đi ra ngoài làm việc rồi, buổi chiều về.
回来 了 就 让 他 给 我 打 个 电话 。 | Huílái le jiù ràng tā gěi wǒ dǎ ge diànhuà. | Về rồi thì bảo ông ấy gọi cho tôi 1 cuộc điện thoại.
好 的 ， 他 到 了 办公室 我 就 告诉 他 。 | Hǎo de, tā dào le bàngōngshì wǒ jiù gàosu tā. | Được, ông ấy đến văn phòng thì tôi nói với ông ấy.
雨 下 得 真 大 。 你 怎么 回去 ？ 我 送 你 吧 。 | Yǔ xià de zhēn dà. Nǐ zěnme huíqu? Wǒ sòng nǐ ba. | Mưa to thật. Bạn về thế nào? Tôi tiễn bạn nhé.
没事 ， 我 出去 叫 辆 出租车 就 行 了 。 | Méishì, wǒ chūqù jiào liàng chūzūchē jiù xíng le. | Không sao, tôi đi ra ngoài gọi chiếc taxi là được.
那 你 等等 ， 我 上 楼 去 给 你 拿 把 伞 。 | Nà nǐ děngdeng, wǒ shàng lóu qù gěi nǐ ná bǎ sǎn. | Thế bạn đợi tôi 1 chút, tôi lên lầu lấy cho bạn cái ô.
好 的 ， 我 跟 你 一起 上去 吧 。 | Hǎo de, wǒ gēn nǐ yìqǐ shàngqu ba. | Được, tôi đi lên cùng bạn nhé.
你 在 这儿 等 吧 ， 我 拿 了 伞 就 下来 。 | Nǐ zài zhèr děng ba, wǒ ná le sǎn jiù xiàlai. | Bạn đợi ở đây đi, tôi lấy ô xong rồi xuống.
你 看 ， 我 这么 胖 ， 怎么 办 呢 ？ | Nǐ kàn, wǒ zhème pàng, zěnme bàn ne? | Anh xem, em mập như vậy, làm thế nào bây giờ?
你 每 天 晚上 吃 了 饭 就 睡觉 ， 也 不 出去 走走 ， 能 不 胖 吗 ？ | Nǐ měi tiān wǎnshang chī le fàn jiù shuìjiào, yě bù chūqù zǒuzou, néng bú pàng ma? | Em mỗi tối ăn xong liền đi ngủ, cũng không ra ngoài đi lại, có thể không mập sao?
其实 我 每 天 都 运动 。 | Qíshí wǒ měi tiān dōu yùndòng. | Thật ra mỗi ngày em đều vận động.
但是 你 一点儿 也 没 瘦 ！ 你 做 什么 运动 了 ？ | Dànshì nǐ yìdiǎnr yě méi shòu! Nǐ zuò shénme yùndòng le? | Nhưng em không gầy đi chút nào! Em vận động cái gì rồi?
做饭 呢 。 | Zuòfàn ne. | Nấu cơm đấy.`},
{id:'hsk3-bai-3', nhom:'HSK 3', ten:"Bài 3: Trên bàn có rất nhiều đồ uống", tu:`
还是 | háishi | hay (dùng để hỏi lựa chọn)
或者 | huòzhě | hoặc (dùng cho câu trần thuật)
爬山 | páshān | leo núi
座 | zuò | lượng từ của núi, tòa nhà
小心 | xiǎoxīn | cẩn thận
裤子 | kùzi | quần
衬衫 | chènshān | áo sơ mi
裙子 | qúnzi | váy, đầm
T恤衫 | T xùshān | áo thun
牛仔裤 | niúzǎikù | quần bò, quần jean
记得 | jìde | nhớ, còn nhớ
元 | yuán | đồng (đơn vị tiền)
新鲜 | xīnxiān | tươi
味道 | wèidào | mùi vị
甜 | tián | ngọt
酸 | suān | chua
苦 | kǔ | đắng
辣 | là | cay
咸 | xián | mặn
放 | fàng | đặt, để
饮料 | yǐnliào | đồ uống
舒服 | shūfu | dễ chịu, thoải mái
花 | huā | hoa; tiêu tốn
绿 | lǜ | xanh lá cây
绿茶 | lǜchá | trà xanh
花茶 | huāchá | trà hoa
灰色 | huīsè | màu xám
紫色 | zǐsè | màu tím
棕色 | zōngsè | màu nâu
橙色 | chéngsè | màu cam
挂 | guà | treo
站 | zhàn | đứng
穿 | chuān | mặc
墙 | qiáng | tường
照顾 | zhàogù | chăm sóc
迟到 | chídào | đến trễ`, cum:`
小心 点儿 | xiǎoxīn diǎnr | cẩn thận chút
路 上 小心 | lù shang xiǎoxīn | đi đường cẩn thận
黑 裤子 | hēi kùzi | quần đen
穿 裤子 | chuān kùzi | mặc quần
长 裤 | cháng kù | quần dài
短 裤 | duǎn kù | quần ngắn
一 条 裤子 | yì tiáo kùzi | 1 cái quần
记得 打电话 | jìde dǎ diànhuà | nhớ gọi điện thoại
记得 带 钱 | jìde dài qián | nhớ đem tiền
记得 回家 的 路 | jìde huíjiā de lù | nhớ đường về nhà
六 件 衬衫 | liù jiàn chènshān | 6 cái áo sơ mi
不 新鲜 | bù xīnxiān | không tươi
新鲜 的 水果 | xīnxiān de shuǐguǒ | trái cây tươi
新鲜 的 鱼 | xīnxiān de yú | cá tươi
新鲜 的 菜 | xīnxiān de cài | thức ăn tươi
新鲜 的 花 | xīnxiān de huā | hoa tươi
新鲜 的 肉 | xīnxiān de ròu | thịt tươi
真 甜 | zhēn tián | ngọt thật
放 在 桌子 上 | fàng zài zhuōzi shang | đặt ở trên bàn
放 在 哪儿 | fàng zài nǎr | đặt ở đâu
放 在 外边 | fàng zài wàibian | đặt ở bên ngoài
很 舒服 | hěn shūfu | rất dễ chịu
不 舒服 | bù shūfu | không thoải mái
看 花 | kàn huā | ngắm hoa
送 花 | sòng huā | tặng hoa
一 朵 花 | yì duǒ huā | 1 đóa hoa
一 束 花 | yí shù huā | 1 bó hoa
花 时间 | huā shíjiān | tiêu tốn thời gian
花 钱 | huā qián | tiêu tiền
墙 上 | qiáng shang | trên tường`, cau:`
你 喜欢 喝 茶 还是 咖啡 ？ | Nǐ xǐhuan hē chá háishi kāfēi? | Bạn thích uống trà hay cà phê?
我 不 知道 他 今年 四十 岁 还是 四十一 岁 。 | Wǒ bù zhīdào tā jīnnián sìshí suì háishi sìshíyī suì. | Tôi không biết anh ta năm nay 40 hay 41 tuổi.
天气 冷 或者 工作 累 的 时候 ， 我 喜欢 喝 杯 热 茶 。 | Tiānqì lěng huòzhě gōngzuò lèi de shíhou, wǒ xǐhuan hē bēi rè chá. | Khi trời lạnh hay công việc mệt, tôi thích uống 1 ly trà nóng.
你 爬 过 山 吗 ？ | Nǐ pá guo shān ma? | Bạn đã từng leo núi chưa?
你 要 小心 。 | Nǐ yào xiǎoxīn. | Bạn phải cẩn thận.
大家 小心 。 | Dàjiā xiǎoxīn. | Mọi người cẩn thận.
我 不 记得 。 | Wǒ bú jìde. | Tôi không nhớ.
你 还 记得 我 吗 ？ | Nǐ hái jìde wǒ ma? | Bạn còn nhớ tôi không?
西瓜 比 苹果 甜 。 | Xīguā bǐ píngguǒ tián. | Dưa hấu ngọt hơn táo.
我 喜欢 吃 甜 的 。 | Wǒ xǐhuan chī tián de. | Tôi thích ăn ngọt.
我 只 学习 汉语 。 | Wǒ zhǐ xuéxí Hànyǔ. | Tôi chỉ học tiếng Trung thôi.
我 只 会 说 ， 不 会 写 。 | Wǒ zhǐ huì shuō, bú huì xiě. | Tôi chỉ biết nói, không biết viết.
今天 只 吃 水果 ， 不 吃饭 。 | Jīntiān zhǐ chī shuǐguǒ, bù chīfàn. | Hôm nay chỉ ăn trái cây, không ăn cơm.
桌子 上 放着 很 多 饮料 。 | Zhuōzi shang fàngzhe hěn duō yǐnliào. | Trên bàn đang để rất nhiều đồ uống.
桌子 上 放着 很 多 东西 。 | Zhuōzi shang fàngzhe hěn duō dōngxi. | Trên bàn đang để rất nhiều đồ.
桌子 上 放着 三 本 书 。 | Zhuōzi shang fàngzhe sān běn shū. | Trên bàn để 3 quyển sách.
今天 我 去 商店 买 了 很 多 新鲜 水果 。 | Jīntiān wǒ qù shāngdiàn mǎi le hěn duō xīnxiān shuǐguǒ. | Hôm nay tôi đi cửa hàng mua rất nhiều trái cây tươi.`},
{id:'hsk3-bai-4', nhom:'HSK 3', ten:"Bài 4: Cô ấy luôn cười khi nói chuyện với khách", tu:`
比赛 | bǐsài | cuộc thi đấu
场 | chǎng | trận (lượng từ thi đấu)
照片 | zhàopiàn | bức ảnh
年级 | niánjí | lớp, cấp
又 | yòu | vừa; lại
聪明 | cōngming | thông minh
热情 | rèqíng | nhiệt tình
努力 | nǔlì | cố gắng, tích cực
总是 | zǒngshì | luôn luôn
回答 | huídá | trả lời
站 | zhàn | đứng
饿 | è | đói
饱 | bǎo | no
超市 | chāoshì | siêu thị
蛋糕 | dàngāo | bánh kem
年轻 | niánqīng | trẻ tuổi
认真 | rènzhēn | nghiêm túc, chăm chỉ
客人 | kèrén | khách, khách hàng
车站 | chēzhàn | trạm xe, bến xe
年轻人 | niánqīngrén | người trẻ
中年人 | zhōngniánrén | người trung niên
老年人 | lǎoniánrén | người già
小孩 | xiǎohái | trẻ em, trẻ con
儿童 | értóng | thiếu nhi, nhi đồng
闷热 | mēnrè | oi bức
音乐 | yīnyuè | âm nhạc
哭 | kū | khóc
笑 | xiào | cười`, cum:`
足球 比赛 | zúqiú bǐsài | trận đấu bóng đá
看 篮球 比赛 | kàn lánqiú bǐsài | xem trận đấu bóng rổ
妈妈 的 照片 | māma de zhàopiàn | bức ảnh của mẹ
看 照片 | kàn zhàopiàn | xem ảnh
比赛 的 照片 | bǐsài de zhàopiàn | bức ảnh trận thi đấu
几 年级 | jǐ niánjí | lớp mấy
大学 一年级 | dàxué yī niánjí | đại học năm nhất
大学 二 年级 | dàxué èr niánjí | đại học năm 2
很 聪明 | hěn cōngming | rất thông minh
热情 帮助 别人 | rèqíng bāngzhù biérén | nhiệt tình giúp đỡ người khác
努力 学习 | nǔlì xuéxí | cố gắng học tập
努力 工作 | nǔlì gōngzuò | cố gắng làm việc
努力 找 工作 | nǔlì zhǎo gōngzuò | cố gắng tìm việc làm
回答 问题 | huídá wèntí | trả lời câu hỏi
回答 老师 的 问题 | huídá lǎoshī de wèntí | trả lời câu hỏi của giáo viên
没 回答 对 | méi huídá duì | chưa trả lời đúng
站 在 我 旁边 | zhàn zài wǒ pángbiān | đứng bên cạnh tôi
吃 蛋糕 | chī dàngāo | ăn bánh kem
生日 蛋糕 | shēngrì dàngāo | bánh sinh nhật
一 块 蛋糕 | yí kuài dàngāo | 1 miếng bánh kem
一 个 蛋糕 | yí ge dàngāo | 1 cái bánh kem
年轻 的 时候 | niánqīng de shíhou | lúc còn trẻ
认真 学习 | rènzhēn xuéxí | nghiêm túc học tập
认真 工作 | rènzhēn gōngzuò | nghiêm túc làm việc
认真 听 | rènzhēn tīng | nghiêm túc nghe
跟 客人 说话 | gēn kèrén shuōhuà | nói chuyện với khách hàng
外国 客人 | wàiguó kèrén | khách nước ngoài
站 起来 | zhàn qǐlai | đứng lên
坐 下来 | zuò xiàlai | ngồi xuống
听 音乐 | tīng yīnyuè | nghe nhạc
唱着 歌 洗澡 | chàngzhe gē xǐzǎo | vừa hát vừa tắm`, cau:`
她 总是 笑着 跟 客人 说话 。 | Tā zǒngshì xiàozhe gēn kèrén shuōhuà. | Cô ấy luôn cười khi nói chuyện với khách hàng.
他 比 我 聪明 。 | Tā bǐ wǒ cōngming. | Anh ấy thông minh hơn tôi.
我 家 小 狗 很 聪明 。 | Wǒ jiā xiǎo gǒu hěn cōngming. | Con chó con nhà tôi rất thông minh.
越南人 很 热情 。 | Yuènánrén hěn rèqíng. | Người Việt Nam rất nhiệt tình.
你 要 努力 。 | Nǐ yào nǔlì. | Bạn phải cố gắng lên.
他 总是 笑着 说话 。 | Tā zǒngshì xiàozhe shuōhuà. | Anh ấy luôn cười khi nói chuyện.
他 总是 穿 黑色 的 。 | Tā zǒngshì chuān hēisè de. | Anh ấy luôn mặc đồ màu đen.
我 不 知道 怎么 回答 。 | Wǒ bù zhīdào zěnme huídá. | Tôi không biết làm sao để trả lời.
我 不 知道 怎么 回答 你 的 问题 。 | Wǒ bù zhīdào zěnme huídá nǐ de wèntí. | Tôi không biết làm sao trả lời câu hỏi của bạn.
门 外 站着 一 个 人 。 | Mén wài zhànzhe yí ge rén. | Ở ngoài cửa có 1 người đang đứng.
你 饿 了 吗 ？ | Nǐ è le ma? | Bạn đói chưa?
你 不 饿 吗 ？ | Nǐ bú è ma? | Bạn không đói hả?
我 很 饿 ， 我 想 吃饭 。 | Wǒ hěn è, wǒ xiǎng chīfàn. | Tôi rất đói, tôi muốn ăn cơm.
汉语 又 难 又 有 意思 。 | Hànyǔ yòu nán yòu yǒu yìsi. | Tiếng Trung vừa khó vừa thú vị.
我 吃 饱 了 。 | Wǒ chī bǎo le. | Tôi ăn no rồi.
我 听着 音乐 做 作业 。 | Wǒ tīngzhe yīnyuè zuò zuòyè. | Tôi vừa nghe nhạc vừa làm bài tập.
孩子 哭着 叫 妈妈 。 | Háizi kūzhe jiào māma. | Đứa trẻ vừa khóc vừa gọi mẹ.`},
{id:'hsk3-bai-5', nhom:'HSK 3', ten:"Bài 5: Dạo này tôi càng ngày càng béo", tu:`
发烧 | fāshāo | sốt
为 | wèi | vì, cho
照顾 | zhàogù | chăm sóc
用 | yòng | cần, dùng
感冒 | gǎnmào | bị cảm
季节 | jìjié | mùa
当然 | dāngrán | đương nhiên
春天 | chūntiān | mùa xuân
夏天 | xiàtiān | mùa hè
秋天 | qiūtiān | mùa thu
冬天 | dōngtiān | mùa đông
草 | cǎo | cỏ
裙子 | qúnzi | váy, đầm
最近 | zuìjìn | gần đây, dạo này
附近 | fùjìn | gần đây, quanh đây (nơi chốn)
越 | yuè | càng
越来越 | yuèláiyuè | càng ngày càng
家庭 | jiātíng | gia đình
病人 | bìngrén | người bệnh
自己 | zìjǐ | bản thân, tự mình
坏 | huài | hỏng, hư; xấu
没用 | méi yòng | vô dụng`, cum:`
小心 感冒 | xiǎoxīn gǎnmào | cẩn thận bị cảm
发 高烧 | fā gāoshāo | sốt cao
照顾 家庭 | zhàogù jiātíng | chăm sóc gia đình
照顾 妻子 | zhàogù qīzi | chăm sóc vợ
照顾 丈夫 | zhàogù zhàngfu | chăm sóc chồng
照顾 孩子 | zhàogù háizi | chăm sóc con cái
照顾 病人 | zhàogù bìngrén | chăm sóc người bệnh
不 用 | bú yòng | không cần
不 能 用 | bù néng yòng | không thể dùng được
花 开 的 季节 | huā kāi de jìjié | mùa hoa nở
当然 可以 | dāngrán kěyǐ | đương nhiên có thể
当然 喜欢 你 | dāngrán xǐhuan nǐ | đương nhiên thích bạn
当然 不 对 | dāngrán bú duì | đương nhiên không đúng
当然 记得 | dāngrán jìde | đương nhiên nhớ
穿 裙子 | chuān qúnzi | mặc váy
一 条 裙子 | yì tiáo qúnzi | 1 chiếc váy
新 买 的 红 裙子 | xīn mǎi de hóng qúnzi | chiếc váy đỏ mới mua
不 用 穿 裙子 | bú yòng chuān qúnzi | không cần mặc váy
最近 几 十 年 | zuìjìn jǐ shí nián | mấy mươi năm gần đây
自己 照顾 自己 | zìjǐ zhàogù zìjǐ | tự chăm sóc bản thân
跟 他 说话 | gēn tā shuōhuà | nói chuyện với anh ấy`, cau:`
我 最近 越来越 胖 了 。 | Wǒ zuìjìn yuèláiyuè pàng le. | Dạo này tôi càng ngày càng béo ra.
我 儿子 发 高烧 了 。 | Wǒ érzi fā gāoshāo le. | Con trai tôi bị sốt cao rồi.
你 发烧 了 ， 去 看 医生 吧 。 | Nǐ fāshāo le, qù kàn yīshēng ba. | Bạn bị sốt rồi, đi khám bệnh đi.
他 在 照顾 病人 呢 。 | Tā zài zhàogù bìngrén ne. | Anh ấy đang chăm sóc người bệnh.
用 我 去 接 你 吗 ？ | Yòng wǒ qù jiē nǐ ma? | Cần tôi đi đón bạn không?
我 用 一 个 小时 做 作业 。 | Wǒ yòng yí ge xiǎoshí zuò zuòyè. | Tôi dùng 1 tiếng đồng hồ để làm bài tập.
我 用 四十 块 买 了 一 把 伞 。 | Wǒ yòng sìshí kuài mǎi le yì bǎ sǎn. | Tôi dùng 40 đồng mua 1 cây dù.
现在 没有 笔记本电脑 和 手机 用 。 | Xiànzài méiyǒu bǐjìběn diànnǎo hé shǒujī yòng. | Bây giờ không có laptop và điện thoại để dùng.
中国 有 四 个 季节 ： 春 、 夏 、 秋 、 冬 。 | Zhōngguó yǒu sì ge jìjié: chūn, xià, qiū, dōng. | Trung Quốc có 4 mùa: xuân, hạ, thu, đông.
我 最 喜欢 春天 ， 因为 天气 不 冷 也 不 热 。 | Wǒ zuì xǐhuan chūntiān, yīnwèi tiānqì bù lěng yě bú rè. | Tôi thích nhất mùa xuân, bởi vì thời tiết không lạnh cũng không nóng.
最近 怎么样 ？ | Zuìjìn zěnmeyàng? | Gần đây như thế nào?
最近 很 忙 。 | Zuìjìn hěn máng. | Gần đây rất bận.
最近 我 一直 很 忙 。 | Zuìjìn wǒ yìzhí hěn máng. | Gần đây tôi bận suốt.
最近 好 吗 ？ | Zuìjìn hǎo ma? | Gần đây khỏe không?
妈妈 为 我 一 个 晚上 没 睡觉 。 | Māma wèi wǒ yí ge wǎnshang méi shuìjiào. | Mẹ vì tôi 1 đêm không ngủ.
我 觉得 汉语 越来越 有 意思 。 | Wǒ juéde Hànyǔ yuèláiyuè yǒu yìsi. | Tôi cảm thấy tiếng Hán càng lúc càng thú vị.`},
{id:'hsk3-bai-6', nhom:'HSK 3', ten:"Bài 6: Sao bỗng dưng lại không tìm thấy?", tu:`
眼镜 | yǎnjìng | mắt kính
眼睛 | yǎnjing | con mắt
突然 | tūrán | bỗng nhiên, đột nhiên
离开 | líkāi | rời khỏi
清楚 | qīngchu | rõ ràng
刚才 | gāngcái | lúc nãy
刚 | gāng | vừa mới
帮忙 | bāngmáng | giúp đỡ
特别 | tèbié | vô cùng, rất; đặc biệt
讲 | jiǎng | giải thích, nói
明白 | míngbai | hiểu; rõ ràng, dễ hiểu
锻炼 | duànliàn | tập thể dục
音乐 | yīnyuè | âm nhạc
公园 | gōngyuán | công viên
聊天儿 | liáotiānr | tán gẫu
睡着 | shuìzháo | ngủ được
更 | gèng | càng, hơn nữa
镜子 | jìngzi | cái gương
戴 | dài | đeo, đội
发生 | fāshēng | xảy ra
音乐会 | yīnyuèhuì | nhạc hội
拐 | guǎi | rẽ
转 | zhuǎn | rẽ, chuyển
往 | wǎng | về phía`, cum:`
突然 生病 了 | tūrán shēngbìng le | đột nhiên bị bệnh rồi
突然 感冒 了 | tūrán gǎnmào le | đột nhiên bị cảm rồi
突然 不 想 说话 | tūrán bù xiǎng shuōhuà | đột nhiên không muốn nói chuyện
突然 离开 | tūrán líkāi | đột nhiên rời khỏi
离开 几 天 | líkāi jǐ tiān | rời khỏi vài ngày
离开 他 | líkāi tā | rời khỏi anh ấy
离开 家 | líkāi jiā | rời khỏi nhà
离 不 开 | lí bu kāi | không thể rời xa
看 清楚 | kàn qīngchu | nhìn rõ
听 清楚 | tīng qīngchu | nghe rõ
说 清楚 | shuō qīngchu | nói rõ
一点儿 也 不 清楚 | yìdiǎnr yě bù qīngchu | một chút cũng không rõ
不 太 清楚 | bú tài qīngchu | không rõ lắm
快 来 帮忙 | kuài lái bāngmáng | mau tới giúp đỡ
帮 个 忙 | bāng ge máng | giúp một việc
特别 喜欢 | tèbié xǐhuan | rất thích
特别 着急 | tèbié zháojí | rất lo lắng
特别 胖 | tèbié pàng | rất mập
特别 瘦 | tèbié shòu | rất ốm
特别 聪明 | tèbié cōngming | rất thông minh
特别 努力 | tèbié nǔlì | rất cố gắng
特别 饿 | tèbié è | rất đói
讲课 | jiǎngkè | giảng bài
讲 清楚 | jiǎng qīngchu | giảng rõ, nói rõ
讲话 | jiǎnghuà | nói chuyện, phát biểu
不 明白 | bù míngbai | không hiểu
听 明白 | tīng míngbai | nghe hiểu
锻炼 身体 | duànliàn shēntǐ | tập thể dục
多 锻炼 | duō duànliàn | tập thể dục nhiều
学习 音乐 | xuéxí yīnyuè | học âm nhạc
去 公园 玩 | qù gōngyuán wán | đi công viên chơi
戴 眼镜 | dài yǎnjìng | đeo kính
戴上 眼镜 | dàishàng yǎnjìng | đeo kính lên
去 不 了 | qù bu liǎo | không đi được
往 前 走 | wǎng qián zǒu | đi thẳng
往 左 走 | wǎng zuǒ zǒu | rẽ trái, đi về bên trái`, cau:`
你 带 眼镜 了 吗 ？ | Nǐ dài yǎnjìng le ma? | Bạn đem theo mắt kính chưa?
当然 带 了 。 | Dāngrán dài le. | Đương nhiên đem rồi.
突然 好 想 你 。 | Tūrán hǎo xiǎng nǐ. | Đột nhiên rất nhớ bạn.
怎么 突然 找 不 到 了 ？ | Zěnme tūrán zhǎo bu dào le? | Sao đột nhiên tìm không thấy nữa rồi?
我 离 不 开 眼镜 。 | Wǒ lí bu kāi yǎnjìng. | Tôi không thể rời xa mắt kính được.
你 刚才 去 哪儿 了 ？ | Nǐ gāngcái qù nǎr le? | Bạn vừa đi đâu rồi?
刚才 他 说 什么 ？ | Gāngcái tā shuō shénme? | Vừa nãy anh ta nói gì vậy?
我 去年 刚 回 到 越南 。 | Wǒ qùnián gāng huí dào Yuènán. | Năm ngoái tôi vừa mới về tới Việt Nam.
他 刚 出去 买 东西 。 | Tā gāng chūqù mǎi dōngxi. | Anh ấy vừa mới đi ra ngoài mua đồ.
我 刚 学 了 一 年 汉语 。 | Wǒ gāng xué le yì nián Hànyǔ. | Tôi vừa mới học 1 năm tiếng Trung.
希望 大家 多多 帮忙 。 | Xīwàng dàjiā duōduō bāngmáng. | Mong mọi người giúp đỡ nhiều.
谢谢 你 的 帮忙 。 | Xièxie nǐ de bāngmáng. | Cảm ơn bạn đã giúp đỡ.
这个 手机 很 特别 。 | Zhège shǒujī hěn tèbié. | Cái điện thoại này rất đặc biệt.
这个 人 很 特别 。 | Zhège rén hěn tèbié. | Con người này rất đặc biệt.
我 已经 明白 了 。 | Wǒ yǐjīng míngbai le. | Tôi đã hiểu rồi.
我 突然 想 去 公园 。 | Wǒ tūrán xiǎng qù gōngyuán. | Đột nhiên tôi muốn đi công viên.
有 时间 就 找 你 聊天儿 。 | Yǒu shíjiān jiù zhǎo nǐ liáotiānr. | Có thời gian thì tìm bạn nói chuyện.
外面 突然 下 大雨 了 。 | Wàimiàn tūrán xià dàyǔ le. | Bên ngoài bỗng nhiên mưa rất to.
刚 来 中国 的 时候 ， 我 一 个 朋友 也 没有 。 | Gāng lái Zhōngguó de shíhou, wǒ yí ge péngyou yě méiyǒu. | Lúc mới tới Trung Quốc, 1 người bạn tôi cũng không có.
这 本 书 对 我 很 特别 。 | Zhè běn shū duì wǒ hěn tèbié. | Quyển sách này rất đặc biệt với tôi.
你 送给 我 的 礼物 很 特别 。 | Nǐ sònggěi wǒ de lǐwù hěn tèbié. | Món quà bạn tặng cho tôi rất đặc biệt.
我 想 跟 你 聊 一 聊 。 | Wǒ xiǎng gēn nǐ liáo yì liáo. | Tôi muốn nói chuyện với bạn 1 tí.
睡觉 以前 喝 杯 热 茶 ， 你 会 睡 得 更 好 。 | Shuìjiào yǐqián hē bēi rè chá, nǐ huì shuì de gèng hǎo. | Trước khi đi ngủ uống 1 ly trà nóng, bạn sẽ ngủ càng ngon.
英语 很 难 ， 汉语 更 难 。 | Yīngyǔ hěn nán, Hànyǔ gèng nán. | Tiếng Anh rất khó, tiếng Trung càng khó.
我 写 得 这么 小 ， 你 看 得 见 吗 ？ | Wǒ xiě de zhème xiǎo, nǐ kàn de jiàn ma? | Tôi viết nhỏ như vậy, bạn thấy được không?`},
{id:'hsk3-bai-7', nhom:'HSK 3', ten:"Bài 7: Tôi với cô ấy quen nhau 5 năm rồi", tu:`
同事 | tóngshì | đồng nghiệp
以前 | yǐqián | trước đây, trước kia
银行 | yínháng | ngân hàng
久 | jiǔ | lâu, lâu dài
感兴趣 | gǎn xìngqù | có hứng thú, thích
结婚 | jiéhūn | kết hôn, cưới
结束 | jiéshù | kết thúc
结果 | jiéguǒ | kết quả
欢迎 | huānyíng | hoan nghênh, chào mừng
迟到 | chídào | đến muộn
半 | bàn | một nửa, rưỡi
接 | jiē | đón
刻 | kè | 15 phút
差 | chà | kém, thiếu
离婚 | líhūn | ly hôn
婚姻 | hūnyīn | hôn nhân
差一点儿 | chà yìdiǎnr | suýt nữa, một chút nữa
约会 | yuēhuì | hẹn hò`, cum:`
我 的 同事 | wǒ de tóngshì | đồng nghiệp của tôi
天黑 以前 | tiānhēi yǐqián | trước khi trời tối
很 久 以前 | hěn jiǔ yǐqián | rất lâu trước đây
不 久 以前 | bù jiǔ yǐqián | không lâu trước đây
长久 | chángjiǔ | dài lâu
多 久 | duō jiǔ | bao lâu
很 感兴趣 | hěn gǎn xìngqù | rất có hứng thú
不 感兴趣 | bù gǎn xìngqù | không có hứng thú`, cau:`
我 跟 她 都 认识 五 年 了 。 | Wǒ gēn tā dōu rènshi wǔ nián le. | Tôi với cô ấy quen nhau được năm năm rồi.
李 月 是 我 的 同事 。 | Lǐ yuè shì wǒ de tóngshì. | Lý Nguyệt là đồng nghiệp của tôi.
我 以前 很 喜欢 。 | Wǒ yǐqián hěn xǐhuan. | Trước đây tôi rất thích.
银行 在 学校 旁边 。 | Yínháng zài xuéxiào pángbiān. | Ngân hàng ở bên cạnh trường học.
我 姐姐 在 银行 工作 。 | Wǒ jiějie zài yínháng gōngzuò. | Chị tôi làm việc ở ngân hàng.
我 对 汉语 感兴趣 。 | Wǒ duì Hànyǔ gǎn xìngqù. | Tôi có hứng thú với tiếng Trung.
我 对 电影 感兴趣 。 | Wǒ duì diànyǐng gǎn xìngqù. | Tôi có hứng thú với phim.
小 丽 对 音乐 感兴趣 。 | Xiǎo Lì duì yīnyuè gǎn xìngqù. | Tiểu Lệ có hứng thú với âm nhạc.
你 学 汉语 多 久 了 ？ | Nǐ xué Hànyǔ duō jiǔ le? | Bạn học tiếng Trung bao lâu rồi?
我 在 这 家 公司 工作 了 三 年 。 | Wǒ zài zhè jiā gōngsī gōngzuò le sān nián. | Tôi đã làm việc ở công ty này 3 năm.
我 学 了 六 个 月 汉语 了 。 | Wǒ xué le liù ge yuè Hànyǔ le. | Tôi đã học 6 tháng tiếng Trung rồi.
我 等 了 你 半 个 小时 了 。 | Wǒ děng le nǐ bàn ge xiǎoshí le. | Tôi đã đợi bạn nửa tiếng rồi.
最近 我 突然 对 中国 电影 感兴趣 。 | Zuìjìn wǒ tūrán duì Zhōngguó diànyǐng gǎn xìngqù. | Gần đây tôi đột nhiên có hứng thú với phim Trung Quốc.
学 了 六 个 月 后 ， 我 对 汉语 不 感兴趣 了 。 | Xué le liù ge yuè hòu, wǒ duì Hànyǔ bù gǎn xìngqù le. | Sau 6 tháng học tôi không có hứng thú với tiếng Trung nữa.`},
{id:'hsk3-bai-8', nhom:'HSK 3', ten:"Bài 8: Em đi đâu anh đi đến đó", tu:`
房子 | fángzi | nhà
方便 | fāngbiàn | thuận tiện
又 | yòu | lại (đã lặp lại)
再 | zài | lại (chưa xảy ra)
满意 | mǎnyì | hài lòng, vừa ý
电梯 | diàntī | thang máy
层 | céng | tầng
害怕 | hàipà | sợ
熊猫 | xióngmāo | gấu trúc
见面 | jiànmiàn | gặp, gặp nhau
安静 | ānjìng | yên tĩnh
可乐 | kělè | coca-cola
一会儿 | yíhuìr | chốc lát, một lát
马上 | mǎshàng | ngay lập tức
洗手间 | xǐshǒujiān | nhà vệ sinh
卫生间 | wèishēngjiān | nhà vệ sinh
老 | lǎo | già, cũ
几乎 | jīhū | hầu như, gần như
变化 | biànhuà | thay đổi
健康 | jiànkāng | khỏe mạnh, sức khỏe
重要 | zhòngyào | quan trọng
态度 | tàidù | thái độ
工资 | gōngzī | tiền lương
热闹 | rènao | náo nhiệt
自由 | zìyóu | tự do`, cum:`
往 下 看 | wǎng xià kàn | nhìn xuống dưới
很 满意 | hěn mǎnyì | rất hài lòng
非常 满意 | fēicháng mǎnyì | vô cùng hài lòng
不 满意 | bù mǎnyì | không hài lòng
不 太 满意 | bú tài mǎnyì | không hài lòng lắm
上 层 | shàng céng | tầng trên
下 层 | xià céng | tầng dưới
等 电梯 | děng diàntī | đợi thang máy
坐 电梯 | zuò diàntī | đi thang máy
感到 害怕 | gǎndào hàipà | cảm thấy sợ hãi
不 用 害怕 | bú yòng hàipà | không cần sợ hãi
一点儿 也 不 害怕 | yìdiǎnr yě bú hàipà | một chút cũng không sợ
经常 见面 | jīngcháng jiànmiàn | thường xuyên gặp mặt
等 我 一会儿 | děng wǒ yíhuìr | đợi tôi một chút
再 睡 一会儿 | zài shuì yíhuìr | ngủ thêm một chút nữa
一 只 熊猫 | yì zhī xióngmāo | 1 con gấu trúc
马上 到 家 | mǎshàng dào jiā | đến nhà liền
马上 去 | mǎshàng qù | đi ngay lập tức
马上 好 | mǎshàng hǎo | xong liền
马上 离开 | mǎshàng líkāi | rời đi ngay
几乎 不 知道 | jīhū bù zhīdào | hầu như không biết
几乎 看 不 到 | jīhū kàn bu dào | hầu như không thấy
几乎 没有 | jīhū méiyǒu | hầu như không có
突然 变化 | tūrán biànhuà | đột nhiên thay đổi
天气 变化 | tiānqì biànhuà | thay đổi thời tiết
中国 的 变化 | Zhōngguó de biànhuà | sự thay đổi của Trung Quốc
身体 健康 | shēntǐ jiànkāng | thân thể khỏe mạnh
健康 最 重要 | jiànkāng zuì zhòngyào | sức khỏe quan trọng nhất`, cau:`
你 去 哪儿 我 就 去 哪儿 。 | Nǐ qù nǎr wǒ jiù qù nǎr. | Em đi đâu thì anh đi đến đó.
客人 对 服务员 很 满意 。 | Kèrén duì fúwùyuán hěn mǎnyì. | Khách hàng rất hài lòng với nhân viên phục vụ.
我 住 三 层 。 | Wǒ zhù sān céng. | Tôi ở tầng 3.
我 突然 感到 害怕 。 | Wǒ tūrán gǎndào hàipà. | Đột nhiên tôi cảm thấy sợ hãi.
希望 以后 能 再 见面 。 | Xīwàng yǐhòu néng zài jiànmiàn. | Hy vọng sau này có thể gặp lại.
我 是 一 个 喜欢 安静 的 人 。 | Wǒ shì yí ge xǐhuan ānjìng de rén. | Tôi là 1 người thích sự yên tĩnh.
让 妹妹 再 玩 一会儿 。 | Ràng mèimei zài wán yíhuìr. | Để em gái chơi thêm 1 chút nữa.
她 走路 一会儿 慢 ， 一会儿 快 。 | Tā zǒulù yíhuìr màn, yíhuìr kuài. | Cô ấy đi bộ lúc chậm lúc nhanh.
马上 告诉 他 。 | Mǎshàng gàosu tā. | Nói cho anh ấy biết liền đi.
我 几乎 忙 了 一 天 。 | Wǒ jīhū máng le yì tiān. | Tôi hầu như bận rộn cả ngày.
他 几乎 每 天 都 出去 游泳 。 | Tā jīhū měi tiān dōu chūqù yóuyǒng. | Anh ấy hầu như mỗi ngày đều đi bơi.
二十 年 过去 了 ， 你 几乎 没 什么 变化 。 | èrshí nián guòqu le, nǐ jīhū méi shénme biànhuà. | 20 năm đã đi qua rồi, bạn hầu như không có gì thay đổi.
因为 每 天 运动 ， 所以 他 很 健康 。 | Yīnwèi měi tiān yùndòng, suǒyǐ tā hěn jiànkāng. | Bởi vì vận động mỗi ngày, cho nên anh ta rất khỏe mạnh.
你 喜欢 就 买 吧 ， 最 重要 的 是 你 觉得 开心 。 | Nǐ xǐhuan jiù mǎi ba, zuì zhòngyào de shì nǐ juéde kāixīn. | Bạn thích thì mua đi, quan trọng nhất là bạn cảm thấy vui.
他 又 来 了 。 | Tā yòu lái le. | Anh ta lại đến rồi.
今天 他 不 在 家 ， 你 明天 再 来 吧 。 | Jīntiān tā bú zài jiā, nǐ míngtiān zài lái ba. | Hôm nay anh ta không có ở nhà, bạn ngày mai lại đến đi.
我 对 你们 今天 的 学习 态度 很 满意 。 | Wǒ duì nǐmen jīntiān de xuéxí tàidù hěn mǎnyì. | Tôi rất hài lòng với thái độ học tập của các bạn hôm nay.
好久 没 跟 他 见面 了 。 | Hǎojiǔ méi gēn tā jiànmiàn le. | Lâu rồi không gặp anh ấy.
我 马上 给 你 送 过去 。 | Wǒ mǎshàng gěi nǐ sòng guòqu. | Tôi giao cho bạn ngay.`},
{id:'hsk3-bai-9', nhom:'HSK 3', ten:"Bài 9: Cô ấy nói tiếng Trung hay như người Trung Quốc", tu:`
中文 | Zhōngwén | tiếng Trung
班 | bān | lớp
一样 | yíyàng | giống nhau, như nhau
最后 | zuìhòu | cuối cùng (thứ tự)
终于 | zhōngyú | cuối cùng cũng
关于 | guānyú | về (việc gì)
放心 | fàngxīn | yên tâm
生活 | shēnghuó | cuộc sống
一定 | yídìng | nhất định, chắc chắn
决定 | juédìng | quyết định
解决 | jiějué | giải quyết
担心 | dānxīn | lo lắng
比较 | bǐjiào | tương đối, khá
了解 | liǎojiě | hiểu rõ
先 | xiān | trước, trước hết
中间 | zhōngjiān | giữa, chính giữa
参加 | cānjiā | tham gia
影响 | yǐngxiǎng | ảnh hưởng
影响力 | yǐngxiǎnglì | sức ảnh hưởng
向 | xiàng | hướng, về phía`, cum:`
我们 班 | wǒmen bān | lớp chúng tôi
他们 班 | tāmen bān | lớp của họ
跟 中国人 一样 | gēn Zhōngguórén yíyàng | giống y như người Trung Quốc
最后 一 个 | zuìhòu yí ge | cái cuối cùng
最后 两 个 字 | zuìhòu liǎng ge zì | hai chữ cuối cùng
到 最后 | dào zuìhòu | đến cuối cùng
不 放心 | bú fàngxīn | không yên tâm
别 担心 | bié dānxīn | đừng lo lắng
不 用 担心 | bú yòng dānxīn | không cần lo lắng
一定 会 喜欢 | yídìng huì xǐhuan | nhất định sẽ thích
比较 好 | bǐjiào hǎo | khá tốt
比较 小 | bǐjiào xiǎo | khá nhỏ
比较 大 | bǐjiào dà | khá lớn
比较 容易 | bǐjiào róngyì | khá dễ
比较 喜欢 | bǐjiào xǐhuan | khá thích
比较 担心 | bǐjiào dānxīn | khá lo lắng
参加 比赛 | cānjiā bǐsài | tham gia thi đấu
不 参加 | bù cānjiā | không tham gia
受 影响 | shòu yǐngxiǎng | chịu ảnh hưởng
不 受 影响 | bú shòu yǐngxiǎng | không chịu ảnh hưởng
有 一定 的 影响 | yǒu yídìng de yǐngxiǎng | có sự ảnh hưởng nhất định
外国 的 影响 | wàiguó de yǐngxiǎng | ảnh hưởng của nước ngoài`, cau:`
她 的 汉语 说 得 跟 中国人 一样 好 。 | Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo. | Cô ấy nói tiếng Trung hay như người Trung Quốc vậy.
我 今天 终于 来 到 北京 了 。 | Wǒ jīntiān zhōngyú lái dào Běijīng le. | Cuối cùng hôm nay tôi cũng đến được Bắc Kinh rồi.
我 对 这儿 的 生活 比较 了解 。 | Wǒ duì zhèr de shēnghuó bǐjiào liǎojiě. | Tôi khá hiểu rõ cuộc sống ở đây.
我 比较 了解 这儿 的 生活 。 | Wǒ bǐjiào liǎojiě zhèr de shēnghuó. | Tôi khá hiểu cuộc sống ở đây.
你 在 哪 个 班 ？ | Nǐ zài nǎ ge bān? | Bạn học lớp nào?
我 和 他 一样 高 。 | Wǒ hé tā yíyàng gāo. | Tôi cao bằng anh ấy.
我 跟 哥哥 一样 高 。 | Wǒ gēn gēge yíyàng gāo. | Tôi cao bằng anh tôi.
妹妹 跟 姐姐 一样 漂亮 。 | Mèimei gēn jiějie yíyàng piàoliang. | Em gái đẹp y như chị gái.
你 放心 吧 。 | Nǐ fàngxīn ba. | Bạn yên tâm đi.
你 可以 放心 了 。 | Nǐ kěyǐ fàngxīn le. | Bạn có thể yên tâm rồi.
你 还 担心 什么 ？ | Nǐ hái dānxīn shénme? | Bạn còn lo lắng cái gì?
妈妈 一定 会 担心 。 | Māma yídìng huì dānxīn. | Mẹ nhất định sẽ lo lắng.
汉语 比较 容易 学 。 | Hànyǔ bǐjiào róngyì xué. | Tiếng Trung khá dễ học.
我 比较 喜欢 游泳 。 | Wǒ bǐjiào xǐhuan yóuyǒng. | Tôi khá là thích bơi.
我 先 走 了 。 | Wǒ xiān zǒu le. | Tôi đi trước nha.
你 先 休息 吧 。 | Nǐ xiān xiūxi ba. | Bạn nghỉ ngơi trước đi.
我 想 参加 篮球 比赛 。 | Wǒ xiǎng cānjiā lánqiú bǐsài. | Tôi muốn tham gia thi đấu bóng rổ.`},
{id:'hsk3-bai-10', nhom:'HSK 3', ten:"Bài 10: Môn toán khó hơn môn lịch sử nhiều", tu:`
个子 | gèzi | vóc dáng, thân hình
矮 | ǎi | thấp
历史 | lìshǐ | lịch sử
体育 | tǐyù | thể dục
数学 | shùxué | toán học
方便 | fāngbiàn | thuận tiện
自行车 | zìxíngchē | xe đạp
骑 | qí | cưỡi, đi (xe)
旧 | jiù | cũ
换 | huàn | đổi, thay thế
地方 | dìfang | chỗ, nơi
中介 | zhōngjiè | môi giới
世界 | shìjiè | thế giới
主要 | zhǔyào | chủ yếu
环境 | huánjìng | môi trường
附近 | fùjìn | vùng lân cận
体育场 | tǐyùchǎng | sân vận động
历史学家 | lìshǐxuéjiā | nhà sử học
文学 | wénxué | văn học
内容 | nèiróng | nội dung
上网 | shàngwǎng | lên mạng
加班 | jiābān | tăng ca`, cum:`
高 个子 | gāo gèzi | vóc dáng cao
矮 个子 | ǎi gèzi | vóc dáng thấp
历史 课 | lìshǐ kè | môn lịch sử
越南 历史 | Yuènán lìshǐ | lịch sử Việt Nam
中国 历史 | Zhōngguó lìshǐ | lịch sử Trung Quốc
体育 课 | tǐyù kè | môn thể dục
数学 课 | shùxué kè | môn toán
数学 老师 | shùxué lǎoshī | giáo viên toán
非常 方便 | fēicháng fāngbiàn | vô cùng thuận tiện
不 方便 | bù fāngbiàn | không tiện
一点儿 也 不 方便 | yìdiǎnr yě bù fāngbiàn | không thuận tiện chút nào
公共 自行车 | gōnggòng zìxíngchē | xe đạp công cộng
换 钱 | huàn qián | đổi tiền
换 人 | huàn rén | đổi người
换 房间 | huàn fángjiān | đổi phòng
换 衣服 | huàn yīfu | thay quần áo
找 个 地方 吃饭 | zhǎo ge dìfang chīfàn | tìm 1 nơi ăn cơm
学习 环境 | xuéxí huánjìng | môi trường học tập
工作 环境 | gōngzuò huánjìng | môi trường làm việc
主要 内容 | zhǔyào nèiróng | nội dung chủ yếu`, cau:`
数学 比 历史 难 多 了 。 | Shùxué bǐ lìshǐ nán duō le. | Môn toán khó hơn môn lịch sử nhiều.
他 的 个子 跟 我 一样 高 。 | Tā de gèzi gēn wǒ yíyàng gāo. | Vóc dáng của anh ấy cao giống như tôi.
生活 越来越 方便 。 | Shēnghuó yuèláiyuè fāngbiàn. | Cuộc sống càng ngày càng thuận tiện.
你 是 什么 地方 的 人 ？ | Nǐ shì shénme dìfang de rén? | Bạn là người ở đâu?
我 比较 喜欢 住 在 安静 的 地方 。 | Wǒ bǐjiào xǐhuan zhù zài ānjìng de dìfang. | Tôi khá thích sống ở nơi yên tĩnh.
我们 去 别的 地方 聊聊天儿 吧 。 | Wǒmen qù biéde dìfang liáoliaotiānr ba. | Chúng ta đi nơi khác trò chuyện đi.
我 这个 地方 有点儿 疼 。 | Wǒ zhège dìfang yǒudiǎnr téng. | Chỗ này của tôi hơi đau.
主要 是 你 喜欢 。 | Zhǔyào shì nǐ xǐhuan. | Chủ yếu là bạn thích.
工作 环境 很 好 。 | Gōngzuò huánjìng hěn hǎo. | Môi trường công việc rất tốt.
主要 是 环境 安静 。 | Zhǔyào shì huánjìng ānjìng. | Chủ yếu là môi trường yên tĩnh.
我 住 在 附近 。 | Wǒ zhù zài fùjìn. | Tôi sống ở gần đây.`},
{id:'hsk3-bai-11', nhom:'HSK 3', ten:"Bài 11: Đừng quên tắt máy điều hòa", tu:`
图书馆 | túshūguǎn | thư viện
借 | jiè | mượn, vay
还 | huán | trả
词典 | cídiǎn | từ điển
灯 | dēng | đèn
会议 | huìyì | hội nghị, cuộc họp
会议室 | huìyìshì | phòng họp
开会 | kāihuì | họp (động từ)
结束 | jiéshù | kết thúc
忘记 | wàngjì | quên
空调 | kōngtiáo | máy điều hòa
关 | guān | tắt, đóng
地铁 | dìtiě | tàu điện ngầm
双 | shuāng | đôi
筷子 | kuàizi | đũa
啤酒 | píjiǔ | bia
口 | kǒu | miếng, ngụm
瓶子 | píngzi | lọ, bình, chai
笔记本电脑 | bǐjìběn diànnǎo | máy tính xách tay
电子邮件 | diànzǐ yóujiàn | email
习惯 | xíguàn | quen, thói quen
查 | chá | tra, kiểm tra
交通工具 | jiāotōng gōngjù | phương tiện giao thông
联系方式 | liánxì fāngshì | thông tin liên hệ
咬 | yǎo | cắn
干净 | gānjìng | sạch sẽ
扔 | rēng | ném, vứt
翻译 | fānyì | dịch, phiên dịch
垃圾桶 | lājītǒng | thùng rác
调料 | tiáoliào | gia vị`, cum:`
借 书 | jiè shū | mượn sách
借 车 | jiè chē | mượn xe
借 钱 | jiè qián | mượn tiền
还 书 | huán shū | trả sách
还 车 | huán chē | trả xe
还 钱 | huán qián | trả tiền
汉语 词典 | Hànyǔ cídiǎn | từ điển tiếng Trung
英语 词典 | Yīngyǔ cídiǎn | từ điển tiếng Anh
汉英 词典 | Hàn-Yīng cídiǎn | từ điển Trung Anh
一 本 词典 | yì běn cídiǎn | 1 quyển từ điển
红灯 | hóngdēng | đèn đỏ
绿灯 | lǜdēng | đèn xanh
红绿灯 | hónglǜdēng | đèn giao thông
开 灯 | kāi dēng | mở đèn
关 灯 | guān dēng | tắt đèn
开 空调 | kāi kōngtiáo | mở điều hòa
关 空调 | guān kōngtiáo | tắt điều hòa
不 能 忘记 | bù néng wàngjì | không thể quên
一 双 筷子 | yì shuāng kuàizi | 1 đôi đũa
一 双 眼睛 | yì shuāng yǎnjing | 1 đôi mắt
一 双 手 | yì shuāng shǒu | 1 đôi tay
喝 啤酒 | hē píjiǔ | uống bia
新鲜 啤酒 | xīnxiān píjiǔ | bia tươi
喝 一 口 啤酒 | hē yì kǒu píjiǔ | uống 1 ngụm bia
小 瓶子 | xiǎo píngzi | cái chai nhỏ
这 瓶 啤酒 | zhè píng píjiǔ | chai bia này
那 瓶 可乐 | nà píng kělè | chai coca đó
打开 笔记本电脑 | dǎkāi bǐjìběn diànnǎo | mở laptop lên
看 电子邮件 | kàn diànzǐ yóujiàn | xem email
发 电子邮件 | fā diànzǐ yóujiàn | gửi email
好 习惯 | hǎo xíguàn | thói quen tốt
坏 习惯 | huài xíguàn | thói quen xấu
不 太 习惯 | bú tài xíguàn | không quen lắm
查 词典 | chá cídiǎn | tra từ điển
咬 一 口 | yǎo yì kǒu | cắn 1 miếng`, cau:`
别 忘 了 把 空调 关 了 。 | Bié wàng le bǎ kōngtiáo guān le. | Đừng quên tắt máy điều hòa nhé.
你 有 汉语 词典 吗 ？ | Nǐ yǒu Hànyǔ cídiǎn ma? | Bạn có từ điển tiếng Trung không?
桌子 上 放着 一 本 词典 。 | Zhuōzi shang fàngzhe yì běn cídiǎn. | Trên bàn đang để 1 cuốn từ điển.
我 家 刚 买 了 一 台 空调 。 | Wǒ jiā gāng mǎi le yì tái kōngtiáo. | Nhà tôi vừa mua 1 cái điều hòa.
会议 什么时候 开始 ？ | Huìyì shénme shíhou kāishǐ? | Cuộc họp khi nào bắt đầu?
会议 什么时候 结束 ？ | Huìyì shénme shíhou jiéshù? | Cuộc họp khi nào kết thúc?
电影 九 点 半 结束 。 | Diànyǐng jiǔ diǎn bàn jiéshù. | Bộ phim kết thúc lúc 9 giờ rưỡi.
我 不 会 忘记 那 件 事 。 | Wǒ bú huì wàngjì nà jiàn shì. | Tôi sẽ không quên chuyện kia.
你 不要 忘记 关 空调 。 | Nǐ búyào wàngjì guān kōngtiáo. | Bạn đừng có quên tắt điều hòa.
你 不要 忘记 关 灯 。 | Nǐ búyào wàngjì guān dēng. | Bạn đừng quên tắt đèn.
他 坐 地铁 去 医院 。 | Tā zuò dìtiě qù yīyuàn. | Anh ấy đi tàu điện ngầm đến bệnh viện.
越南人 用 筷子 吃饭 。 | Yuènánrén yòng kuàizi chīfàn. | Người Việt Nam ăn cơm bằng đũa.
我 不 能 喝 啤酒 。 | Wǒ bù néng hē píjiǔ. | Tôi không thể uống bia.
我 一 口 啤酒 也 不 能 喝 。 | wǒ yì kǒu píjiǔ yě bù néng hē. | 1 ngụm bia tôi cũng không thể uống được.
我 已经 习惯 了 。 | Wǒ yǐjīng xíguàn le. | Tôi đã quen rồi.
我 不 习惯 早起 。 | Wǒ bù xíguàn zǎoqǐ. | Tôi không quen với việc dậy sớm.`},
{id:'hsk3-bai-12', nhom:'HSK 3', ten:"Bài 12: Hãy để đồ quan trọng ở chỗ tôi", tu:`
太阳 | tàiyáng | mặt trời
月亮 | yuèliang | mặt trăng
西 | xī | phía tây
东边 | dōngbian | hướng đông
西边 | xībian | hướng tây
南边 | nánbian | hướng nam
北边 | běibian | hướng bắc
生气 | shēngqì | tức giận
行李 | xíngli | hành lý
行李箱 | xínglixiāng | vali
箱子 | xiāngzi | cái hộp, thùng, rương
自己 | zìjǐ | tự mình, bản thân
包 | bāo | túi; bao, bọc
钱包 | qiánbāo | ví tiền
书包 | shūbāo | cặp sách
背包 | bēibāo | ba lô
发现 | fāxiàn | phát hiện, tìm ra
护照 | hùzhào | hộ chiếu
起飞 | qǐfēi | cất cánh
降落 | jiàngluò | đáp xuống, hạ cánh
司机 | sījī | tài xế
教 | jiāo | dạy
教学 | jiàoxué | việc dạy học
画 | huà | vẽ
需要 | xūyào | cần
黑板 | hēibǎn | bảng đen
升起 | shēngqǐ | mọc lên
落下 | luòxià | lặn xuống, rớt xuống`, cum:`
很 生气 | hěn shēngqì | rất tức giận
太 生气 | tài shēngqì | tức giận quá
非常 生气 | fēicháng shēngqì | vô cùng tức giận
越 看 越 生气 | yuè kàn yuè shēngqì | càng nhìn càng tức giận
办 护照 | bàn hùzhào | làm hộ chiếu
发现 问题 | fāxiàn wèntí | phát hiện vấn đề
出租车 司机 | chūzūchē sījī | tài xế taxi
地铁 司机 | dìtiě sījī | tài xế tàu điện ngầm
火车 司机 | huǒchē sījī | tài xế xe lửa
教 汉语 | jiāo Hànyǔ | dạy tiếng Hán
教 数学 | jiāo shùxué | dạy toán
教 历史 | jiāo lìshǐ | dạy lịch sử
教 体育 | jiāo tǐyù | dạy thể dục
需要 三十 分钟 | xūyào sānshí fēnzhōng | cần 30 phút
一 幅 画 | yì fú huà | 1 bức tranh`, cau:`
把 重要 的 东西 放 在 我 这儿 吧 。 | Bǎ zhòngyào de dōngxi fàng zài wǒ zhèr ba. | Hãy để những đồ quan trọng ở chỗ tôi đi.
太阳 出来 了 。 | Tàiyáng chūlái le. | Mặt trời mọc lên rồi.
太阳 从 西边 出来 了 。 | Tàiyáng cóng xībian chūlái le. | Mặt trời mọc từ hướng tây (ý nói chuyện khó tin).
太阳 从 东边 升起 。 | Tàiyáng cóng dōngbian shēngqǐ. | Mặt trời mọc từ hướng đông.
太阳 从 西边 落下 。 | Tàiyáng cóng xībian luòxià. | Mặt trời lặn xuống phía tây.
最近 我 特别 容易 生气 。 | Zuìjìn wǒ tèbié róngyì shēngqì. | Gần đây tôi vô cùng dễ nổi giận.
经理 生气 了 。 | Jīnglǐ shēngqì le. | Giám đốc nổi giận rồi.
你 生 什么 气 ？ | Nǐ shēng shénme qì? | Bạn đang giận gì vậy?
不要 生 我 的 气 。 | Búyào shēng wǒ de qì. | Đừng giận tôi.
我 的 行李箱 是 蓝色 的 ， 你 的 呢 ？ | Wǒ de xínglixiāng shì lánsè de, nǐ de ne? | Vali của tôi là màu xanh da trời, vali của bạn màu gì?
你 把 行李箱 放 到 车 后面 吧 。 | Nǐ bǎ xínglixiāng fàng dào chē hòumiàn ba. | Bạn đem vali để vào phía sau của xe đi.
你 把 衣服 放 到 行李箱 里 吧 。 | Nǐ bǎ yīfu fàng dào xínglixiāng li ba. | Bạn đem quần áo để vào trong vali đi.
把 书 放 到 自己 的 书包 里 。 | Bǎ shū fàng dào zìjǐ de shūbāo li. | Đem sách để vào cặp của mình.
你 的 包 里 有 什么 ？ | Nǐ de bāo li yǒu shénme? | Trong túi bạn có gì?
你 办 护照 了 吗 ？ | Nǐ bàn hùzhào le ma? | Bạn làm hộ chiếu chưa?
把 护照 放 到 行李箱 里 。 | Bǎ hùzhào fàng dào xínglixiāng li. | Đem hộ chiếu bỏ vào trong vali.
桌子 上 放着 一 本 护照 。 | Zhuōzi shang fàngzhe yì běn hùzhào. | Trên bàn đang để 1 cuốn hộ chiếu.
飞机 起飞 了 吗 ？ | Fēijī qǐfēi le ma? | Máy bay cất cánh chưa?
飞机 快要 起飞 了 。 | Fēijī kuàiyào qǐfēi le. | Máy bay sắp cất cánh rồi.
我 自己 做 了 早饭 。 | Wǒ zìjǐ zuò le zǎofàn. | Tự tôi đã nấu bữa ăn sáng rồi.
她 自己 去 学校 。 | Tā zìjǐ qù xuéxiào. | Cô ấy tự đi đến trường.
他 能 照顾 好 自己 。 | Tā néng zhàogù hǎo zìjǐ. | Anh ấy có thể chăm sóc tốt bản thân mình.
自己 做 好 自己 的 事 。 | Zìjǐ zuò hǎo zìjǐ de shì. | Tự mình làm tốt việc của chính mình.
我 最后 发现 自己 喜欢 跳舞 。 | Wǒ zuìhòu fāxiàn zìjǐ xǐhuan tiàowǔ. | Cuối cùng tôi phát hiện bản thân thích khiêu vũ.
你 需要 帮忙 吗 ？ | Nǐ xūyào bāngmáng ma? | Bạn cần giúp đỡ không?
你 生病 了 ， 医生 说 需要 吃药 。 | Nǐ shēngbìng le, yīshēng shuō xūyào chīyào. | Bạn bị bệnh rồi, bác sĩ nói cần uống thuốc.
我 爷爷 早上 五 点 就 起床 了 ， 我 九 点 才 起床 。 | Wǒ yéye zǎoshang wǔ diǎn jiù qǐchuáng le, wǒ jiǔ diǎn cái qǐchuáng. | Ông nội tôi buổi sáng 5 giờ đã dậy rồi, tôi 9 giờ mới dậy.`},
{id:'hsk3-bai-13', nhom:'HSK 3', ten:"Bài 13: Anh đi bộ về", tu:`
终于 | zhōngyú | cuối cùng cũng
爷爷 | yéye | ông nội
奶奶 | nǎinai | bà nội
礼物 | lǐwù | quà tặng
遇到 | yùdào | tình cờ gặp
习惯 | xíguàn | thói quen
一边 | yìbiān | vừa (làm gì đó)
过去 | guòqù | quá khứ
一般 | yìbān | thông thường
船 | chuán | thuyền
愿意 | yuànyì | đồng ý, sẵn lòng
需要 | xūyào | cần, có nhu cầu
应该 | yīnggāi | nên (đưa ra lời khuyên)
必须 | bìxū | phải (bắt buộc)
生活 | shēnghuó | cuộc sống, sinh sống
校长 | xiàozhǎng | hiệu trưởng
坏 | huài | xấu, hỏng; quá mức
经常 | jīngcháng | thường xuyên
未来 | wèilái | tương lai
伤心 | shāngxīn | đau khổ, buồn
左右 | zuǒyòu | khoảng chừng`, cum:`
终于 等到 你 | zhōngyú děngdào nǐ | cuối cùng cũng đợi được bạn
终于 回来 了 | zhōngyú huílái le | cuối cùng cũng về rồi
终于 完事 了 | zhōngyú wánshì le | cuối cùng cũng hết việc rồi
终于 安静 了 | zhōngyú ānjìng le | cuối cùng cũng yên tĩnh rồi
看 爷爷 | kàn yéye | thăm ông nội
看 奶奶 | kàn nǎinai | thăm bà nội
送 礼物 | sòng lǐwù | tặng quà
新年 礼物 | xīnnián lǐwù | quà năm mới
生日 礼物 | shēngrì lǐwù | quà sinh nhật
遇到 老 同学 | yùdào lǎo tóngxué | vô tình gặp bạn học cũ
遇到 问题 | yùdào wèntí | gặp vấn đề
遇到 爱情 | yùdào àiqíng | gặp tình yêu
遇到 好人 | yùdào hǎorén | gặp người tốt
过去 的 事情 | guòqù de shìqing | những chuyện quá khứ
一般 来 说 | yìbān lái shuō | thông thường mà nói
一般般 | yìbānbān | bình thường, tàm tạm
累 坏 了 | lèi huài le | mệt quá`, cau:`
我 是 走 回来 的 。 | Wǒ shì zǒu huílái de. | Anh đi bộ về.
你 最近 生活 得 怎么样 ？ | Nǐ zuìjìn shēnghuó de zěnmeyàng? | Bạn dạo này sống thế nào rồi?
冬天 终于 到 了 。 | Dōngtiān zhōngyú dào le. | Mùa đông cuối cùng cũng đến rồi.
终于 可以 睡觉 了 。 | Zhōngyú kěyǐ shuìjiào le. | Cuối cùng cũng có thể ngủ rồi.
爷爷 身体 好 吗 ？ | Yéye shēntǐ hǎo ma? | Ông nội có khỏe không?
奶奶 身体 怎么样 ？ | Nǎinai shēntǐ zěnmeyàng? | Sức khỏe bà nội như thế nào?
这 是 送给 你 的 生日 礼物 。 | Zhè shì sònggěi nǐ de shēngrì lǐwù. | Đây là quà sinh nhật tặng cho bạn.
我 一般 十 点 睡觉 。 | Wǒ yìbān shí diǎn shuìjiào. | Tôi thông thường 10 giờ đi ngủ.
一般 人 一 天 会 睡 八 个 小时 左右 。 | Yìbān rén yì tiān huì shuì bā ge xiǎoshí zuǒyòu. | Thông thường mọi người ngủ khoảng 8 tiếng mỗi ngày.
一般 大学 都 有 图书馆 。 | Yìbān dàxué dōu yǒu túshūguǎn. | Thông thường các trường đại học đều có thư viện.
你 一般 几 点 睡觉 ？ | Nǐ yìbān jǐ diǎn shuìjiào? | Bạn thường đi ngủ lúc mấy giờ?
我 愿意 每 天 学习 汉语 。 | Wǒ yuànyì měi tiān xuéxí Hànyǔ. | Tôi đồng ý mỗi ngày học tiếng Trung.
你 愿意 嫁给 我 吗 ？ | Nǐ yuànyì jiàgěi wǒ ma? | Em bằng lòng lấy anh không?`},
{id:'hsk3-bai-14', nhom:'HSK 3', ten:"Bài 14: Hãy mang trái cây đến đây", tu:`
打扫 | dǎsǎo | quét dọn
干净 | gānjìng | sạch sẽ
然后 | ránhòu | sau đó
冰箱 | bīngxiāng | tủ lạnh
洗澡 | xǐzǎo | tắm rửa
节目 | jiémù | chương trình, tiết mục
月亮 | yuèliang | mặt trăng
像 | xiàng | giống
盘子 | pánzi | đĩa, mâm
刮风 | guāfēng | nổi gió
叔叔 | shūshu | chú
阿姨 | āyí | dì, cô
故事 | gùshi | truyện, câu chuyện
声音 | shēngyīn | âm thanh, tiếng
菜单 | càidān | thực đơn
简单 | jiǎndān | đơn giản
香蕉 | xiāngjiāo | chuối
二维码 | èrwéimǎ | mã QR
扫码 | sǎomǎ | quét mã
精彩 | jīngcǎi | sinh động, tuyệt vời`, cum:`
打扫 房间 | dǎsǎo fángjiān | dọn dẹp căn phòng
害怕 打扫 | hàipà dǎsǎo | sợ dọn dẹp
慢慢 打扫 | mànmàn dǎsǎo | từ từ dọn dẹp
七 点 开始 打扫 | qī diǎn kāishǐ dǎsǎo | 7 giờ bắt đầu dọn dẹp
洗 干净 | xǐ gānjìng | rửa, giặt sạch
洗 不 干净 | xǐ bu gānjìng | rửa, giặt không sạch
买 冰箱 | mǎi bīngxiāng | mua tủ lạnh
洗 个 澡 | xǐ ge zǎo | tắm một cái
电视 节目 | diànshì jiémù | chương trình tivi
这个 节目 | zhège jiémù | chương trình này
音乐 节目 | yīnyuè jiémù | chương trình âm nhạc
看 月亮 | kàn yuèliang | ngắm trăng
讲 故事 | jiǎng gùshi | kể chuyện
听 故事 | tīng gùshi | nghe kể chuyện
中文 菜单 | Zhōngwén càidān | menu tiếng Trung
英文 菜单 | Yīngwén càidān | menu tiếng Anh
非常 简单 | fēicháng jiǎndān | vô cùng đơn giản
简单 的 生活 | jiǎndān de shēnghuó | cuộc sống đơn giản
吃 香蕉 | chī xiāngjiāo | ăn chuối
扫 二维码 | sǎo èrwéimǎ | quét mã QR`, cau:`
你 把 水果 拿 过来 。 | Nǐ bǎ shuǐguǒ ná guòlai. | Cậu hãy mang trái cây đến đây.
你 把 房间 打扫 干净 吧 。 | Nǐ bǎ fángjiān dǎsǎo gānjìng ba. | Bạn hãy dọn dẹp căn phòng sạch sẽ đi.
把 冰箱 里 的 西瓜 拿 出来 。 | Bǎ bīngxiāng li de xīguā ná chūlái. | Lấy trái dưa hấu trong tủ lạnh ra đi.
有 人 喜欢 一边 洗澡 一边 唱歌 。 | Yǒu rén xǐhuan yìbiān xǐzǎo yìbiān chànggē. | Có người thích vừa tắm vừa hát.
他 像 孩子 一样 。 | Tā xiàng háizi yíyàng. | Anh ấy giống như con nít vậy.
词典 像 我们 的 老师 。 | Cídiǎn xiàng wǒmen de lǎoshī. | Từ điển giống như giáo viên của chúng tôi vậy.
我 和 哥哥 都 不 像 爸爸 ， 我们 像 妈妈 。 | Wǒ hé gēge dōu bú xiàng bàba, wǒmen xiàng māma. | Tôi và anh trai đều không giống ba, chúng tôi giống mẹ.
月亮 像 盘子 一样 。 | Yuèliang xiàng pánzi yíyàng. | Mặt trăng giống y như cái đĩa.
今天 我 吃 了 一 盘 水果 。 | Jīntiān wǒ chī le yì pán shuǐguǒ. | Hôm nay tôi đã ăn 1 đĩa trái cây.
今天 下雨 还 刮风 。 | Jīntiān xiàyǔ hái guāfēng. | Hôm nay trời mưa còn có gió nữa.
讲讲 你 年轻 时 的 故事 吧 。 | Jiǎngjiang nǐ niánqīng shí de gùshi ba. | Kể chuyện lúc bạn còn trẻ đi.
这 是 什么 声音 ？ | Zhè shì shénme shēngyīn? | Âm thanh gì vậy?
把 声音 开 大 点儿 。 | Bǎ shēngyīn kāi dà diǎnr. | Tăng âm lượng lên.
把 声音 关 小 点儿 。 | Bǎ shēngyīn guān xiǎo diǎnr. | Giảm âm lượng xuống.
这 件 事 不 简单 。 | Zhè jiàn shì bù jiǎndān. | Chuyện này không đơn giản.
我 已经 把 房间 打扫 干净 了 。 | Wǒ yǐjīng bǎ fángjiān dǎsǎo gānjìng le. | Con đã quét sạch phòng rồi.`},
{id:'hsk3-bai-15', nhom:'HSK 3', ten:"Bài 15: Những câu khác đều không có vấn đề", tu:`
留学 | liúxué | du học
留学生 | liúxuéshēng | du học sinh
水平 | shuǐpíng | trình độ
提高 | tígāo | nâng cao, tiến bộ
练习 | liànxí | bài tập, luyện tập
完成 | wánchéng | hoàn thành
句子 | jùzi | câu
其他 | qítā | cái khác
发 | fā | gửi đi
要求 | yāoqiú | yêu cầu
注意 | zhùyì | chú ý
上网 | shàngwǎng | lên mạng
除了 | chúle | ngoài ra, ngoài... ra
新闻 | xīnwén | tin tức
花 | huā | tốn, tiêu tốn
极了 | jíle | cực kỳ, vô cùng (đứng sau tính từ)
节日 | jiérì | ngày lễ
举行 | jǔxíng | tổ chức
世界 | shìjiè | thế giới
街道 | jiēdào | đường phố
各 | gè | các, mỗi
文化 | wénhuà | văn hóa
春节 | Chūnjié | Tết Nguyên đán
中秋节 | Zhōngqiūjié | Tết Trung thu
会议 | huìyì | hội nghị
短信 | duǎnxìn | tin nhắn`, cum:`
去 中国 留学 | qù Zhōngguó liúxué | đi Trung Quốc du học
出国 留学 | chūguó liúxué | đi nước ngoài du học
汉语 水平 | Hànyǔ shuǐpíng | trình độ tiếng Trung
生活 水平 | shēnghuó shuǐpíng | mức sống
高 水平 | gāo shuǐpíng | trình độ cao
水平 不 高 | shuǐpíng bù gāo | trình độ không cao
提高 汉语 水平 | tígāo Hànyǔ shuǐpíng | nâng cao trình độ tiếng Trung
提高 生活 水平 | tígāo shēnghuó shuǐpíng | nâng cao mức sống
做 练习 | zuò liànxí | làm bài tập
完成 作业 | wánchéng zuòyè | hoàn thành bài tập về nhà
完成 工作 | wánchéng gōngzuò | hoàn thành công việc
刚 完成 | gāng wánchéng | vừa mới hoàn thành
完成 句子 | wánchéng jùzi | hoàn thành câu
这 句 话 | zhè jù huà | câu nói này
其他 国家 | qítā guójiā | những quốc gia khác
其他 公司 | qítā gōngsī | những công ty khác
发 电子邮件 | fā diànzǐ yóujiàn | gửi email
发 短信 | fā duǎnxìn | gửi tin nhắn
没有 要求 | méiyǒu yāoqiú | không có yêu cầu gì
没有 其他 要求 | méiyǒu qítā yāoqiú | không có yêu cầu gì khác
比赛 的 要求 | bǐsài de yāoqiú | yêu cầu của trận đấu
考试 的 要求 | kǎoshì de yāoqiú | yêu cầu của kỳ thi
注意 点儿 | zhùyì diǎnr | chú ý một chút
上 一会儿 网 | shàng yíhuìr wǎng | lên mạng một chút
上网 玩 游戏 | shàngwǎng wán yóuxì | lên mạng chơi game
上网 看电影 | shàngwǎng kàn diànyǐng | lên mạng xem phim
上网 聊天儿 | shàngwǎng liáotiānr | lên mạng nói chuyện
上网 看 新闻 | shàngwǎng kàn xīnwén | lên mạng xem tin tức
新闻 节目 | xīnwén jiémù | chương trình tin tức
高兴 极了 | gāoxìng jíle | rất vui
好 极了 | hǎo jíle | rất tốt
简单 极了 | jiǎndān jíle | rất đơn giản
好吃 极了 | hǎochī jíle | rất ngon
好看 极了 | hǎokàn jíle | rất đẹp
害怕 极了 | hàipà jíle | rất sợ
重要 的 节日 | zhòngyào de jiérì | lễ quan trọng
过节 | guòjié | ăn lễ
举行 会议 | jǔxíng huìyì | tổ chức hội nghị`, cau:`
其他 都 没 什么 问题 。 | Qítā dōu méi shénme wèntí. | Những câu khác đều không có vấn đề.
爸妈 担心 我 去 留学 的 时候 不 会 照顾 自己 。 | Bàmā dānxīn wǒ qù liúxué de shíhou bú huì zhàogù zìjǐ. | Ba mẹ lo lắng khi tôi đi du học không biết chăm sóc bản thân.
明天 开始 练习 踢 足球 。 | Míngtiān kāishǐ liànxí tī zúqiú. | Ngày mai bắt đầu luyện tập đá bóng.
一 分钟 就 完成 了 。 | yì fēnzhōng jiù wánchéng le. | 1 phút đã hoàn thành.
我 没有 其他 问题 。 | Wǒ méiyǒu qítā wèntí. | Tôi không có câu hỏi khác.
请 告诉 其他 人 。 | Qǐng gàosu qítā rén. | Xin hãy nói cho người khác biết.
大家 要 注意 这个 问题 。 | Dàjiā yào zhùyì zhège wèntí. | Mọi người phải chú ý vấn đề này.
我 花 二十 块 钱 买 了 一 个 杯子 。 | Wǒ huā èrshí kuài qián mǎi le yí ge bēizi. | Tôi tốn 20 đồng mua 1 cái ly.
花 十 分钟 就 能 完成 。 | Huā shí fēnzhōng jiù néng wánchéng. | Tốn 10 phút là có thể hoàn thành.
我 的 小 狗 可爱 极了 。 | Wǒ de xiǎo gǒu kě'ài jíle. | Con chó con của tôi rất dễ thương.
今天 天气 冷 极了 。 | Jīntiān tiānqì lěng jíle. | Hôm nay thời tiết rất lạnh.
那 件 衣服 我 喜欢 极了 。 | Nà jiàn yīfu wǒ xǐhuan jíle. | Bộ y phục đó tôi rất thích.
他 满意 极了 。 | Tā mǎnyì jíle. | Anh ta rất hài lòng.`},
{id:'hsk3-bai-16', nhom:'HSK 3', ten:"Bài 16: Mệt đến nỗi tan làm chỉ muốn ngủ", tu:`
城市 | chéngshì | thành phố
农村 | nóngcūn | nông thôn
如果 | rúguǒ | nếu
认为 | rènwéi | cho rằng (khách quan)
以为 | yǐwéi | cứ tưởng rằng (chủ quan)
皮鞋 | píxié | giày da
皮肤 | pífū | làn da
帽子 | màozi | mũ, nón
长 | zhǎng | lớn lên, trông (vẻ ngoài)
可爱 | kě'ài | đáng yêu, dễ thương
米 | mǐ | mét
公斤 | gōngjīn | ki-lô-gam
鼻子 | bízi | mũi
头发 | tóufa | tóc
检查 | jiǎnchá | kiểm tra, khám
检查室 | jiǎncháshì | phòng kiểm tra
脸 | liǎn | mặt
刷牙 | shuāyá | đánh răng
牙刷 | yáshuā | bàn chải đánh răng
牙膏 | yágāo | kem đánh răng
关系 | guānxì | quan hệ
别人 | biérén | người khác
机会 | jīhuì | cơ hội
词语 | cíyǔ | từ ngữ
体检 | tǐjiǎn | khám sức khỏe
运动鞋 | yùndòngxié | giày thể thao
市中心 | shì zhōngxīn | trung tâm thành phố
胡志明市 | Húzhìmíng Shì | thành phố Hồ Chí Minh`, cum:`
住 在 这个 城市 | zhù zài zhège chéngshì | sống ở thành phố này
穿 皮鞋 | chuān píxié | mang giày da
真皮 鞋 | zhēnpí xié | giày da thật
一 双 皮鞋 | yì shuāng píxié | 1 đôi giày da
戴 帽子 | dài màozi | đội mũ
记得 带 帽子 | jìde dài màozi | nhớ mang theo mũ
一 顶 帽子 | yì dǐng màozi | 1 cái mũ
长 高 | zhǎng gāo | cao lên
长 胖 | zhǎng pàng | mập lên
长 大 | zhǎng dà | lớn lên
可爱 极了 | kě'ài jíle | rất dễ thương
一点儿 也 不 可爱 | yìdiǎnr yě bù kě'ài | không dễ thương chút nào
红 鼻子 | hóng bízi | mũi đỏ
小 鼻子 | xiǎo bízi | mũi nhỏ
高 鼻子 | gāo bízi | mũi cao
黑 头发 | hēi tóufa | tóc đen
长 头发 | cháng tóufa | tóc dài
短 头发 | duǎn tóufa | tóc ngắn
要 注意 检查 | yào zhùyì jiǎnchá | phải chú ý kiểm tra
去 医院 检查 | qù yīyuàn jiǎnchá | đi bệnh viện khám
夫妻 关系 | fūqī guānxì | mối quan hệ vợ chồng
师生 关系 | shīshēng guānxì | mối quan hệ thầy trò
朋友 关系 | péngyou guānxì | mối quan hệ bạn bè`, cau:`
我 现在 累 得 下 了 班 就 想 睡觉 。 | Wǒ xiànzài lèi de xià le bān jiù xiǎng shuìjiào. | Bây giờ tôi mệt đến nỗi chỉ muốn đi ngủ sau khi hết giờ làm việc.
我 想 去 其他 城市 看看 。 | Wǒ xiǎng qù qítā chéngshì kànkan. | Tôi muốn đi thành phố khác xem thử.
如果 你 太 累 了 ， 就 休息 一会儿 吧 。 | Rúguǒ nǐ tài lèi le, jiù xiūxi yíhuìr ba. | Nếu như bạn mệt quá, thì nghỉ ngơi 1 chút đi.
如果 你 喜欢 ， 我 就 给 你 买 。 | Rúguǒ nǐ xǐhuan, wǒ jiù gěi nǐ mǎi. | Nếu như bạn thích thì tôi mua cho bạn.
如果 有 钱 ， 我 就 去 旅游 。 | Rúguǒ yǒu qián, wǒ jiù qù lǚyóu. | Nếu như có tiền thì tôi đi du lịch.
如果 不 舒服 ， 我 就 去 看病 。 | Rúguǒ bù shūfu, wǒ jiù qù kànbìng. | Nếu thấy không khỏe thì tôi đi khám bệnh.
如果 明天 下雨 的 话 ， 我们 就 不 能 去 玩 了 。 | Rúguǒ míngtiān xiàyǔ de huà, wǒmen jiù bù néng qù wán le. | Nếu ngày mai trời mưa thì mình không thể đi chơi.
如果 考试 考 得 好 的 话 ， 妈妈 就 给 我 买 一 个 新 手机 。 | Rúguǒ kǎoshì kǎo de hǎo de huà, māma jiù gěi wǒ mǎi yí ge xīn shǒujī. | Nếu thi tốt thì mẹ mua cho tôi 1 chiếc điện thoại mới.
如果 明天 天气 好 ， 我 就 跟 朋友 去 踢 足球 。 | Rúguǒ míngtiān tiānqì hǎo, wǒ jiù gēn péngyou qù tī zúqiú. | Nếu thời tiết ngày mai tốt thì tôi với bạn đi đá bóng.
我 认为 不 是 他 做 的 。 | Wǒ rènwéi bú shì tā zuò de. | Tôi cho rằng không phải anh ấy làm.
很 多 人 认为 他 是 坏人 。 | Hěn duō rén rènwéi tā shì huàirén. | Rất nhiều người cho rằng anh ấy là người xấu.
我 认为 坐 地铁 比 坐 出租车 快 。 | Wǒ rènwéi zuò dìtiě bǐ zuò chūzūchē kuài. | Tôi cho rằng ngồi tàu điện ngầm nhanh hơn ngồi taxi.
我 认为 看 新闻 可以 提高 汉语 水平 。 | Wǒ rènwéi kàn xīnwén kěyǐ tígāo Hànyǔ shuǐpíng. | Tôi cho rằng xem tin tức có thể nâng cao trình độ tiếng Trung.
把 皮鞋 放 在 行李箱 里 。 | Bǎ píxié fàng zài xínglixiāng li. | Đem giày da để vào trong vali.
他 长 得 高高 的 。 | Tā zhǎng de gāogāo de. | Anh ấy rất là cao.
他 长 得 胖胖 的 。 | Tā zhǎng de pàngpàng de. | Anh ấy rất mập.
他 长 得 像 谁 ？ | Tā zhǎng de xiàng shéi? | Anh ấy trông giống ai?
他 的 鼻子 像 他 爸爸 一样 高 。 | Tā de bízi xiàng tā bàba yíyàng gāo. | Cái mũi cao giống y ba nó.
在 机场 要 检查 行李 。 | Zài jīchǎng yào jiǎnchá xíngli. | Phải kiểm tra hành lý tại sân bay.
你们 是 什么 关系 ？ | Nǐmen shì shénme guānxì? | Mối quan hệ của các bạn là gì?
不要 让 别人 知道 。 | Búyào ràng biérén zhīdào. | Đừng để người khác biết.
我 认为 不 应该 这样 做 。 | Wǒ rènwéi bù yīnggāi zhèyàng zuò. | Tôi cho rằng không nên làm như vậy.
今天 我 累 得 不 想 吃饭 。 | Jīntiān wǒ lèi de bù xiǎng chīfàn. | Hôm nay tôi mệt đến nỗi không muốn ăn cơm.`},
{id:'hsk3-bai-17', nhom:'HSK 3', ten:"Bài 17: Ai cũng có cách chữa khỏi \"bệnh\" của em", tu:`
请假 | qǐngjià | xin nghỉ phép
一共 | yígòng | tổng cộng
邻居 | línjū | láng giềng
后来 | hòulái | sau này, sau đó
爱好 | àihào | sở thích
办法 | bànfǎ | cách, biện pháp
想法 | xiǎngfǎ | cách nghĩ
改变 | gǎibiàn | thay đổi
饱 | bǎo | no
为了 | wèile | để, vì
决定 | juédìng | quyết định
选择 | xuǎnzé | lựa chọn
冬天 | dōngtiān | mùa đông
必须 | bìxū | cần phải
根据 | gēnjù | căn cứ vào, dựa vào
情况 | qíngkuàng | tình hình, tình trạng
口 | kǒu | miệng
渴 | kě | khát
口渴 | kǒukě | khát nước
能力 | nénglì | năng lực
经济 | jīngjì | kinh tế
外语 | wàiyǔ | ngoại ngữ
意见 | yìjiàn | ý kiến`, cum:`
什么 情况 | shénme qíngkuàng | chuyện gì vậy
请 一 天 假 | qǐng yì tiān jià | xin nghỉ phép 1 ngày
请 病假 | qǐng bìngjià | xin nghỉ bệnh
一共 三十 块 | yígòng sānshí kuài | tổng cộng 30 đồng
一共 十 年 | yígòng shí nián | tổng cộng 10 năm
好 邻居 | hǎo línjū | hàng xóm tốt
想 办法 | xiǎng bànfǎ | nghĩ cách
好 办法 | hǎo bànfǎ | cách tốt
没有 办法 | méiyǒu bànfǎ | không có cách
没有 其他 办法 | méiyǒu qítā bànfǎ | không có cách khác
决定 去 美国 | juédìng qù Měiguó | quyết định đi Mỹ
做 决定 | zuò juédìng | đưa ra quyết định
决定 学 英语 | juédìng xué Yīngyǔ | quyết định học tiếng Anh
最 好 的 选择 | zuì hǎo de xuǎnzé | lựa chọn tốt nhất
很 难 选择 | hěn nán xuǎnzé | rất khó lựa chọn
选择 见面 时间 | xuǎnzé jiànmiàn shíjiān | lựa chọn thời gian gặp mặt
最后 的 选择 | zuìhòu de xuǎnzé | lựa chọn cuối cùng
选择 旅游 的 地方 | xuǎnzé lǚyóu de dìfang | lựa chọn nơi du lịch
根据 学生 的 爱好 | gēnjù xuésheng de àihào | dựa theo sở thích của học sinh
根据 大家 的 意见 | gēnjù dàjiā de yìjiàn | căn cứ vào ý kiến của mọi người
根据 你 现在 的 情况 | gēnjù nǐ xiànzài de qíngkuàng | căn cứ vào tình hình hiện tại của bạn
工作 情况 | gōngzuò qíngkuàng | tình hình công việc
学习 情况 | xuéxí qíngkuàng | tình hình học tập
生活 情况 | shēnghuó qíngkuàng | tình hình cuộc sống
天气 情况 | tiānqì qíngkuàng | tình hình thời tiết`, cau:`
谁 都 有 办法 看 好 你 的 “ 病 ” 。 | Shéi dōu yǒu bànfǎ kàn hǎo nǐ de "bìng". | Ai cũng có cách chữa khỏi "bệnh" của em.
我 想 请 两 天 假 。 | Wǒ xiǎng qǐng liǎng tiān jià. | Tôi muốn xin nghỉ 2 ngày phép.
我 不 知道 怎么 请假 。 | Wǒ bù zhīdào zěnme qǐngjià. | Tôi không biết làm sao xin nghỉ.
一共 多少 钱 ？ | Yígòng duōshao qián? | Tổng cộng bao nhiêu tiền?
会议 一共 有 二十 人 参加 。 | Huìyì yígòng yǒu èrshí rén cānjiā. | Hội nghị có tổng cộng 20 người tham gia.
你 一共 想 请 几 天 假 ？ | Nǐ yígòng xiǎng qǐng jǐ tiān jià? | Bạn tổng cộng muốn xin nghỉ bao nhiêu ngày?
以前 他 是 我 的 邻居 。 | Yǐqián tā shì wǒ de línjū. | Trước đây anh ấy là hàng xóm của tôi.
这 是 后来 的 事 。 | Zhè shì hòulái de shì. | Đây là chuyện của sau này.
我 努力 学习 ， 后来 考上 了 大学 。 | Wǒ nǔlì xuéxí, hòulái kǎoshàng le dàxué. | Tôi đã cố gắng học tập, sau đó thi đậu đại học.
我 后来 才 知道 。 | Wǒ hòulái cái zhīdào. | Sau này tôi mới biết.
我 后来 才 发现 。 | Wǒ hòulái cái fāxiàn. | Sau này tôi mới phát hiện.
你 的 爱好 是 什么 ？ | Nǐ de àihào shì shénme? | Sở thích của bạn là gì?
这样 也 不 是 办法 啊 。 | Zhèyàng yě bú shì bànfǎ a. | Như vậy cũng không phải là cách.
你 吃 饱 了 吗 ？ | Nǐ chī bǎo le ma? | Bạn ăn no chưa?
我 吃 苹果 吃 到 饱 。 | Wǒ chī píngguǒ chī dào bǎo. | Tôi ăn táo ăn tới no luôn.
先 吃 饱 ， 然后 想 办法 。 | Xiān chī bǎo, ránhòu xiǎng bànfǎ. | Ăn no trước, sau đó nghĩ cách.
为了 学 好 汉语 ， 他 每 天 都 做 练习 。 | Wèile xué hǎo Hànyǔ, tā měi tiān dōu zuò liànxí. | Để học tốt tiếng Trung, mỗi ngày anh ấy đều làm bài tập.
为了 健康 ， 我 每 天 都 跑步 。 | Wèile jiànkāng, wǒ měi tiān dōu pǎobù. | Vì sức khỏe, mỗi ngày tôi đều chạy bộ.
为了 能 自己 去 中国 ， 我 学 汉语 。 | Wèile néng zìjǐ qù Zhōngguó, wǒ xué Hànyǔ. | Để có thể tự mình đi Trung Quốc, tôi học tiếng Trung.
我 决定 每 天 早上 六 点 起床 。 | Wǒ juédìng měi tiān zǎoshang liù diǎn qǐchuáng. | Tôi quyết định thức dậy lúc 6 giờ sáng mỗi ngày.
学 外语 必须 买 词典 。 | Xué wàiyǔ bìxū mǎi cídiǎn. | Học ngoại ngữ cần phải mua từ điển.
这 本 书 你 必须 看 。 | Zhè běn shū nǐ bìxū kàn. | Quyển sách này bạn phải xem nó.
根据 健康 情况 选择 运动 。 | Gēnjù jiànkāng qíngkuàng xuǎnzé yùndòng. | Dựa theo tình hình sức khỏe lựa chọn môn thể thao.`},
{id:'hsk3-bai-18', nhom:'HSK 3', ten:"Bài 18: Tôi tin họ sẽ đồng ý", tu:`
向 | xiàng | đối với, về phía
万 | wàn | vạn, 10 nghìn
只 | zhī | con (lượng từ)
嘴 | zuǐ | miệng
动物 | dòngwù | động vật
动物园 | dòngwùyuán | sở thú
段 | duàn | khoảng, quãng (lượng từ)
不但 | búdàn | không những
而且 | érqiě | mà còn
有名 | yǒumíng | nổi tiếng
同意 | tóngyì | đồng ý
相信 | xiāngxìn | tin tưởng
关于 | guānyú | về
机会 | jīhuì | cơ hội
国家 | guójiā | đất nước, quốc gia
种 | zhǒng | loại
特点 | tèdiǎn | đặc điểm
奇怪 | qíguài | kỳ lạ
研究 | yánjiū | nghiên cứu
地 | de | trợ từ đứng trước động từ, chỉ cách thức
只要 | zhǐyào | chỉ cần
只有 | zhǐyǒu | chỉ có`, cum:`
向 老师 请假 | xiàng lǎoshī qǐngjià | xin giáo viên nghỉ phép
向 经理 请假 | xiàng jīnglǐ qǐngjià | xin giám đốc nghỉ phép
向 前 看 | xiàng qián kàn | nhìn về phía trước
向 外 看 | xiàng wài kàn | nhìn ra ngoài
五 只 猫 | wǔ zhī māo | 5 con mèo
三 只 狗 | sān zhī gǒu | 3 con chó
四 只 熊猫 | sì zhī xióngmāo | 4 con gấu trúc
一 只 鸡 | yì zhī jī | 1 con gà
把 嘴 张开 | bǎ zuǐ zhāngkāi | mở miệng ra
这 段 时间 | zhè duàn shíjiān | khoảng thời gian này
一 段 铁路 | yí duàn tiělù | 1 đoạn đường sắt
一 段 木头 | yí duàn mùtou | 1 khúc gỗ
一 段 文章 | yí duàn wénzhāng | 1 đoạn văn
最 有名 | zuì yǒumíng | nổi tiếng nhất
有名 的 医生 | yǒumíng de yīshēng | bác sĩ nổi tiếng
有名 的 歌手 | yǒumíng de gēshǒu | ca sĩ nổi tiếng
有名 的 大学 | yǒumíng de dàxué | đại học nổi tiếng
相信 自己 | xiāngxìn zìjǐ | tin tưởng bản thân
没有 机会 | méiyǒu jīhuì | không có cơ hội
好 机会 | hǎo jīhuì | cơ hội tốt
最后 的 机会 | zuìhòu de jīhuì | cơ hội cuối cùng
工作 机会 | gōngzuò jīhuì | cơ hội việc làm
不同 的 国家 | bùtóng de guójiā | quốc gia không giống nhau
两 种 人 | liǎng zhǒng rén | 2 loại người
每 种 文化 | měi zhǒng wénhuà | mỗi nền văn hóa
这 种 菜 | zhè zhǒng cài | loại rau này
共同 的 特点 | gòngtóng de tèdiǎn | đặc điểm giống nhau
热情 地 介绍 | rèqíng de jièshào | nhiệt tình giới thiệu`, cau:`
我 相信 他们 会 同意 的 。 | Wǒ xiāngxìn tāmen huì tóngyì de. | Tôi tin rằng họ sẽ đồng ý.
小 明 不 听话 ， 不但 不 写 作业 ， 而且 还 不 吃饭 。 | Xiǎo Míng bù tīnghuà, búdàn bù xiě zuòyè, érqiě hái bù chīfàn. | Tiểu Minh không nghe lời, không những không làm bài tập, mà còn không ăn cơm.
他 不但 会 说 英语 ， 而且 还 会 说 汉语 。 | Tā búdàn huì shuō Yīngyǔ, érqiě hái huì shuō Hànyǔ. | Anh ấy không những biết nói tiếng Anh, mà còn biết nói tiếng Trung nữa.
他 不但 喜欢 踢 足球 ， 而且 还 喜欢 打 篮球 。 | Tā búdàn xǐhuan tī zúqiú, érqiě hái xǐhuan dǎ lánqiú. | Anh ấy không những thích chơi bóng đá, mà còn thích chơi bóng rổ nữa.
他 不但 会 唱歌 ， 而且 还 会 跳舞 。 | Tā búdàn huì chànggē, érqiě hái huì tiàowǔ. | Anh ấy không những biết hát mà còn biết khiêu vũ nữa.
我 不 同意 你 这样 做 。 | Wǒ bù tóngyì nǐ zhèyàng zuò. | Tôi không đồng ý bạn làm như vậy.
你 相信 他 的 话 吗 ？ | Nǐ xiāngxìn tā de huà ma? | Bạn tin lời anh ấy nói không?
我 不 再 相信 你 了 。 | Wǒ bú zài xiāngxìn nǐ le. | Tôi sẽ không tin bạn nữa.
给 我 一 个 机会 。 | Gěi wǒ yí ge jīhuì. | Cho tôi 1 cơ hội.
不同 的 国家 有 不同 的 文化 。 | Bùtóng de guójiā yǒu bùtóng de wénhuà. | Những quốc gia khác nhau sẽ có văn hóa khác nhau.
每 种 文化 都 有 自己 的 特点 。 | Měi zhǒng wénhuà dōu yǒu zìjǐ de tèdiǎn. | Mỗi nền văn hóa đều có đặc điểm riêng của nó.
我 觉得 有点儿 奇怪 。 | Wǒ juéde yǒudiǎnr qíguài. | Tôi cảm thấy có chút kỳ lạ.
我 越 看 越 觉得 奇怪 。 | Wǒ yuè kàn yuè juéde qíguài. | Tôi càng xem càng thấy kỳ lạ.
只要 认真 学习 ， 你 就 能 学 好 汉语 。 | Zhǐyào rènzhēn xuéxí, nǐ jiù néng xué hǎo Hànyǔ. | Chỉ cần học tập chăm chỉ thì bạn sẽ học tốt tiếng Trung.
只要 你 喜欢 ， 我 就 给 你 买 。 | Zhǐyào nǐ xǐhuan, wǒ jiù gěi nǐ mǎi. | Chỉ cần bạn thích thì tôi mua cho bạn.
只有 他 才 能 让 我 高兴 。 | Zhǐyǒu tā cái néng ràng wǒ gāoxìng. | Chỉ có anh ta mới có thể làm tôi vui.`},
{id:'hsk3-bai-19', nhom:'HSK 3', ten:"Bài 19: Anh không nhìn ra được à?", tu:`
耳朵 | ěrduo | tai
脸 | liǎn | mặt, khuôn mặt
短 | duǎn | ngắn
马 | mǎ | ngựa
骑马 | qí mǎ | cưỡi ngựa
张 | zhāng | tờ, tấm (lượng từ vật phẳng)
位 | wèi | vị (lượng từ cho người, kính trọng)
蓝 | lán | xanh da trời
秋天 | qiūtiān | mùa thu
过 | guò | ăn mừng, trải qua
鸟 | niǎo | chim
哭 | kū | khóc
黄河 | Huánghé | Hoàng Hà
船 | chuán | thuyền, tàu
经过 | jīngguò | đi ngang qua, trải qua
停 | tíng | dừng lại
西服 | xīfú | đồ vest
纸 | zhǐ | giấy
看起来 | kàn qǐlai | trông có vẻ
看上去 | kàn shàngqu | nhìn có vẻ
想起来 | xiǎng qǐlai | nhớ ra`, cum:`
短 时间 | duǎn shíjiān | thời gian ngắn
短 头发 | duǎn tóufa | tóc ngắn
骑马 比赛 的 照片 | qí mǎ bǐsài de zhàopiàn | bức ảnh đua ngựa
一 张 报纸 | yì Zhāng bàozhǐ | 1 tờ báo
两 张 桌子 | liǎng Zhāng zhuōzi | 2 cái bàn
三 张 纸 | sān Zhāng zhǐ | 3 tờ giấy
四 张 地图 | sì Zhāng dìtú | 4 tấm bản đồ
五 张 照片 | wǔ Zhāng zhàopiàn | 5 tấm hình
这 位 医生 | zhè wèi yīshēng | vị bác sĩ này
那 位 小姐 | nà wèi xiǎojiě | vị tiểu thư đó
那 位 先生 | nà wèi xiānsheng | vị tiên sinh đó
蓝 西服 | lán xīfú | đồ vest màu xanh
蓝 衬衫 | lán chènshān | áo sơ mi xanh
经过 三 个 月 的 选择 | jīngguò sān ge yuè de xuǎnzé | trải qua 3 tháng lựa chọn
经过 二十 年 的 努力 | jīngguò èrshí nián de nǔlì | trải qua 20 năm cố gắng
经过 一 段 时间 | jīngguò yí duàn shíjiān | trải qua 1 khoảng thời gian
经过 一 家 饭店 | jīngguò yì jiā fàndiàn | đi ngang qua 1 nhà hàng
经过 很 多 地方 | jīngguò hěn duō dìfang | đi qua rất nhiều nơi
跑 出来 | pǎo chūlái | chạy ra đây
走 下来 | zǒu xiàlai | đi xuống đây
想 不 出来 | xiǎng bu chūlái | không nghĩ ra`, cau:`
你 没 看 出来 吗 ？ | Nǐ méi kàn chūlái ma? | Anh không nhìn ra được à?
把 头发 放 在 耳朵 后边 。 | Bǎ tóufa fàng zài ěrduo hòubian. | Để tóc ra phía sau tai.
你 的 脸 真 漂亮 。 | Nǐ de liǎn zhēn piàoliang. | Gương mặt của bạn thật đẹp.
他 用 很 短 的 时间 就 完成 了 作业 。 | Tā yòng hěn duǎn de shíjiān jiù wánchéng le zuòyè. | Anh ấy chỉ dùng thời gian ngắn đã hoàn thành bài tập rồi.
他 骑马 骑 得 很 快 。 | Tā qí mǎ qí de hěn kuài. | Anh ấy cưỡi ngựa rất nhanh.
请问 ， 您 是 哪 位 ？ | Qǐngwèn, nín shì nǎ wèi? | Cho hỏi, ngài là ai?
这 位 是 王 经理 。 | Zhè wèi shì Wáng jīnglǐ. | Vị này là giám đốc Vương.
那 位 是 我 的 老师 。 | Nà wèi shì wǒ de lǎoshī. | Vị đó là giáo viên của tôi.
我 坐 在 船 上 。 | Wǒ zuò zài chuán shang. | Tôi ngồi trên thuyền.
这个 字 你 能 写 出来 吗 ？ | Zhège zì nǐ néng xiě chūlái ma? | Chữ này bạn có thể viết ra không?
他 想 出来 一 个 学 汉语 的 好 办法 。 | Tā xiǎng chūlái yí ge xué Hànyǔ de hǎo bànfǎ. | Anh ấy nghĩ ra 1 phương pháp học tốt tiếng Trung.
你 听 出来 了 吗 ？ 这 是 谁 的 声音 ？ | Nǐ tīng chūlái le ma? Zhè shì shéi de shēngyīn? | Bạn có nghe ra không? Đây là giọng nói của ai?
我 看 出来 了 ， 这 是 小 刚 的 女朋友 。 | Wǒ kàn chūlái le, zhè shì Xiǎo Gāng de nǚpéngyou. | Tôi đã nhận ra rồi, đây là bạn gái của Tiểu Cương.
前边 的 车 越 开 越 慢 ， 停 下来 了 。 | Qiánbian de chē yuè kāi yuè màn, tíng xiàlai le. | Chiếc xe phía trước càng lái càng chậm, đã dừng lại rồi.
天 黑 下来 了 ， 孩子们 要 回家 了 。 | Tiān hēi xiàlai le, háizimen yào huíjiā le. | Trời tối rồi, bọn trẻ phải về nhà rồi.
我 真 希望 时间 能 慢 下来 ， 不要 过 得 那么 快 。 | Wǒ zhēn xīwàng shíjiān néng màn xiàlai, búyào guò de nàme kuài. | Tôi thật sự hy vọng thời gian có thể chậm lại, đừng có trôi qua nhanh như vậy.
你 想 起来 我 是 谁 了 吗 ？ | Nǐ xiǎng qǐlai wǒ shì shéi le ma? | Bạn có nhớ ra tôi là ai không?
你 能 想 起来 那 是 什么时候 的 事儿 吗 ？ | Nǐ néng xiǎng qǐlai nà shì shénme shíhou de shìr ma? | Bạn có thể nhớ lại được đó là chuyện xảy ra vào lúc nào không?
这 是 你 做 的 饭 吗 ？ 看上去 很 好吃 。 | Zhè shì nǐ zuò de fàn ma? Kàn shàngqu hěn hǎochī. | Đây là cơm bạn nấu hả? Nhìn có vẻ ngon đó.
他 今天 一 句 话 也 没 说 ， 看起来 有点儿 不 高兴 。 | Tā jīntiān yí jù huà yě méi shuō, kàn qǐlai yǒudiǎnr bù gāoxìng. | Anh ta hôm nay 1 câu cũng không nói, trông có vẻ hơi không vui.`},
{id:'hsk3-bai-20', nhom:'HSK 3', ten:"Bài 20: Mình chịu ảnh hưởng từ anh ấy", tu:`
照相机 | zhàoxiàngjī | máy chụp hình
照相 | zhàoxiàng | chụp hình
照片 | zhàopiàn | tấm hình
被 | bèi | bị, được (chỉ thể bị động)
难过 | nánguò | buồn
东 | dōng | phía đông
信用卡 | xìnyòngkǎ | thẻ tín dụng
关心 | guānxīn | quan tâm, chú ý
成绩 | chéngjì | thành tích, kết quả học tập
成就 | chéngjiù | thành tựu
碗 | wǎn | bát, tô
分 | fēn | phân biệt; chia
解决 | jiějué | giải quyết
试 | shì | thử
真正 | zhēnzhèng | thật sự
多么 | duōme | biết bao, bao nhiêu`, cum:`
解决 不 了 | jiějué bu liǎo | không thể giải quyết
分 不 清楚 | fēn bu qīngchu | không phân biệt rõ ràng
分 不 出来 | fēn bu chūlái | không phân biệt ra
不 分 上下 | bù fēn shàngxià | không phân cao thấp
分 不 开 | fēn bu kāi | không tách rời
两 个 新 碗 | liǎng ge xīn wǎn | 2 cái tô mới
两 碗 米饭 | liǎng wǎn mǐfàn | 2 tô cơm`, cau:`
我 被 他 影响 了 。 | Wǒ bèi tā yǐngxiǎng le. | Mình chịu ảnh hưởng từ anh ấy.
你 带 照相机 了 吗 ？ | Nǐ dài zhàoxiàngjī le ma? | Bạn mang theo máy chụp ảnh chưa?
他 今天 很 难过 ， 因为 考试 没 考 好 。 | Tā jīntiān hěn nánguò, yīnwèi kǎoshì méi kǎo hǎo. | Anh ấy hôm nay rất buồn, bởi vì thi không tốt.
她 难过 地 哭 了 。 | Tā nánguò de kū le. | Cô ấy buồn khóc rồi.
我 难过 的 时候 喜欢 听 音乐 。 | Wǒ nánguò de shíhou xǐhuan tīng yīnyuè. | Lúc tôi buồn, tôi thích nghe nhạc.
你 难过 的 时候 会 做 什么 ？ | Nǐ nánguò de shíhou huì zuò shénme? | Lúc bạn buồn, bạn sẽ làm gì?
我们 向 东 走 ， 就 能 找到 那 家 饭店 。 | Wǒmen xiàng dōng zǒu, jiù néng zhǎodào nà jiā fàndiàn. | Chúng tôi đi về hướng đông, thì có thể tìm được quán ăn đó.
我 家 在 学校 的 东边 。 | Wǒ jiā zài xuéxiào de dōngbian. | Nhà của tôi ở phía đông của trường học.
他 用 信用卡 买 了 很 多 东西 。 | Tā yòng xìnyòngkǎ mǎi le hěn duō dōngxi. | Anh ấy dùng thẻ tín dụng mua rất nhiều đồ.
老师 很 关心 学生 的 健康 。 | Lǎoshī hěn guānxīn xuésheng de jiànkāng. | Giáo viên rất quan tâm sức khỏe của học sinh.
我们 应该 关心 环境 问题 。 | Wǒmen yīnggāi guānxīn huánjìng wèntí. | Chúng ta nên quan tâm đến vấn đề môi trường.
我 的 考试 成绩 很 好 。 | Wǒ de kǎoshì chéngjì hěn hǎo. | Bài thi của tôi đạt kết quả rất tốt.
她 努力 学习 ， 成绩 提高 了 。 | Tā nǔlì xuéxí, chéngjì tígāo le. | Cô ấy tích cực học tập, thành tích nâng cao rồi.
我 买 了 两 个 新 碗 。 | Wǒ mǎi le liǎng ge xīn wǎn. | Tôi mua 2 cái tô mới.
她 把 碗 放 在 桌子 上 。 | Tā bǎ wǎn fàng zài zhuōzi shang. | Cô ấy đem cái chén để lên trên cái bàn.
我 吃 了 两 碗 米饭 。 | Wǒ chī le liǎng wǎn mǐfàn. | Tôi đã ăn 2 tô cơm.
我们 必须 解决 这个 问题 。 | Wǒmen bìxū jiějué zhège wèntí. | Chúng ta phải giải quyết vấn đề này.
这个 问题 很 难 解决 。 | Zhège wèntí hěn nán jiějué. | Vấn đề này rất khó giải quyết.
解决 这个 问题 需要 时间 。 | Jiějué zhège wèntí xūyào shíjiān. | Giải quyết vấn đề này cần có thời gian.
这个 问题 终于 解决 了 。 | Zhège wèntí zhōngyú jiějué le. | Vấn đề này cuối cùng đã được giải quyết.
我 想 试试 这 件 衣服 。 | Wǒ xiǎng shìshi zhè jiàn yīfu. | Tôi muốn thử cái áo này.
儿子 把 你 刚 买 的 苹果 吃完 了 。 | Érzi bǎ nǐ gāng mǎi de píngguǒ chīwán le. | Con trai ăn hết táo bạn vừa mua rồi (câu chữ 把).
你 刚 买 的 苹果 被 儿子 吃完 了 。 | Nǐ gāng mǎi de píngguǒ bèi érzi chīwán le. | Táo bạn vừa mua bị con trai ăn hết rồi (câu chữ 被).`},
{id:'bai-1-tinh-yeu', nhom:'HSK 4', ten:'Bài 1: Tình yêu đơn giản', tu:`
法律 | fǎlǜ | pháp luật, luật
违法 | wéifǎ | phạm pháp
律师 | lǜshī | luật sư
婚姻法 | hūnyīnfǎ | luật hôn nhân
俩 | liǎ | hai (người), bằng 两个
印象 | yìnxiàng | ấn tượng
深 | shēn | sâu, đậm, sâu sắc
浅 | qiǎn | nông, nhạt
深刻 | shēnkè | sâu sắc, khắc sâu
留下 | liúxià | để lại
熟悉 | shúxi | hiểu rõ, quen thuộc
不仅 | bùjǐn | không những, chẳng những
性格 | xìnggé | tính cách
风景 | fēngjǐng | phong cảnh
开玩笑 | kāi wánxiào | nói đùa
从来 | cónglái | từ trước đến nay
最好 | zuìhǎo | tốt nhất
共同 | gòngtóng | chung, cùng
适合 | shìhé | phù hợp (động từ, có tân ngữ)
合适 | héshì | phù hợp (tính từ)
幸福 | xìngfú | hạnh phúc
变成 | biànchéng | trở thành
对方 | duìfāng | đối phương
浪漫 | làngmàn | lãng mạn
够 | gòu | đủ
新鲜感 | xīnxiāngǎn | cảm giác mới mẻ
缺点 | quēdiǎn | khuyết điểm
优点 | yōudiǎn | ưu điểm
接受 | jiēshòu | đón nhận, chấp nhận
虽然 | suīrán | tuy nhiên, mặc dù
即使 | jíshǐ | cho dù
便宜 | piányi | rẻ
更 | gèng | càng
刚 | gāng | vừa mới
祝 | zhù | chúc
羡慕 | xiànmù | ước ao, ngưỡng mộ
爱情 | àiqíng | tình yêu
星星 | xīngxing | ngôi sao
加班 | jiābān | tăng ca, làm thêm
亮 | liàng | chiếu sáng, tỏa sáng
感动 | gǎndòng | cảm động, làm xúc động
自然 | zìrán | đương nhiên, hiển nhiên
原因 | yuányīn | nguyên nhân
互相 | hùxiāng | lẫn nhau, qua lại
吸引 | xīyǐn | hấp dẫn, thu hút
幽默 | yōumò | hóm hỉnh, khôi hài
脾气 | píqi | tính tình, tính khí`, cum:`
简单 的 爱情 | jiǎndān de àiqíng | tình yêu đơn giản
法律 问题 | fǎlǜ wèntí | vấn đề pháp luật
没有 想到 | méiyǒu xiǎngdào | không ngờ tới
印象 很 深 | yìnxiàng hěn shēn | ấn tượng rất sâu sắc
第一 印象 | dì yī yìnxiàng | ấn tượng đầu tiên
有 一点 印象 | yǒu yìdiǎn yìnxiàng | có một chút ấn tượng
没有 印象 | méiyǒu yìnxiàng | không có ấn tượng
对 他 印象 很 深 | duì tā yìnxiàng hěn shēn | ấn tượng rất sâu đối với anh ấy
我们 俩 | wǒmen liǎ | hai người chúng tôi
你们 俩 | nǐmen liǎ | hai người các bạn
他们 俩 | tāmen liǎ | hai người họ
夫妻 俩 | fūqī liǎ | hai vợ chồng
水 很 深 | shuǐ hěn shēn | nước rất sâu
水 很 浅 | shuǐ hěn qiǎn | nước rất cạn
颜色 很 深 | yánsè hěn shēn | màu rất đậm
颜色 很 浅 | yánsè hěn qiǎn | màu rất nhạt
深 蓝 | shēn lán | xanh đậm
浅 蓝 | qiǎn lán | xanh nhạt
共同 的 爱好 | gòngtóng de àihào | cùng chung sở thích
共同 的 朋友 | gòngtóng de péngyou | bạn bè chung
共同点 | gòngtóngdiǎn | điểm giống nhau, điểm chung
幸福感 | xìngfúgǎn | cảm giác hạnh phúc
幸福 的 生活 | xìngfú de shēnghuó | cuộc sống hạnh phúc
幸福 的 人生 | xìngfú de rénshēng | cuộc đời hạnh phúc
幸福 的 婚姻 | xìngfú de hūnyīn | hôn nhân hạnh phúc
挺 幸福 | tǐng xìngfú | rất hạnh phúc
浪漫 的 爱情 | làngmàn de àiqíng | tình yêu lãng mạn
浪漫 的 婚姻 | làngmàn de hūnyīn | hôn nhân lãng mạn
浪漫 的 故事 | làngmàn de gùshi | câu chuyện lãng mạn
接受 他 的 缺点 | jiēshòu tā de quēdiǎn | chấp nhận khuyết điểm của anh ấy
接受 事实 | jiēshòu shìshí | chấp nhận sự thật`, cau:`
我们 俩 是 大学 同学 ， 都 认识 十 年 了 。 | Wǒmen liǎ shì dàxué tóngxué, dōu rènshi shí nián le. | Hai chúng tôi là bạn đại học, quen nhau 10 năm rồi.
她 给 我 留下 很 深 的 印象 。 | Tā gěi wǒ liúxià hěn shēn de yìnxiàng. | Cô ấy để lại cho tôi ấn tượng rất sâu sắc.
他们 俩 是 好 朋友 。 | Tāmen liǎ shì hǎo péngyou. | Hai người họ là bạn tốt.
你们 俩 认识 吗 ？ | Nǐmen liǎ rènshi ma? | Hai người các bạn có quen biết nhau không?
你 对 李 进 有 印象 吗 ？ | Nǐ duì Lǐ Jìn yǒu yìnxiàng ma? | Bạn có ấn tượng gì với Lý Tiến không?
你 觉得 第一 印象 重要 吗 ？ | Nǐ juéde dì yī yìnxiàng zhòngyào ma? | Bạn cảm thấy ấn tượng đầu tiên có quan trọng không?
他 对 这个 地方 很 熟悉 。 | Tā duì zhège dìfang hěn shúxi. | Anh ấy rất quen thuộc với chỗ này.
我 对 小 丽 很 熟悉 。 | Wǒ duì Xiǎo Lì hěn shúxi. | Tôi rất thân quen với Tiểu Lệ.
他们 是 很 熟悉 的 好 朋友 。 | Tāmen shì hěn shúxi de hǎo péngyou. | Họ là những người bạn tốt thân thiết.
他 不仅 会 唱歌 ， 还 会 跳舞 。 | Tā bùjǐn huì chànggē, hái huì tiàowǔ. | Anh ấy không những biết hát mà còn biết khiêu vũ nữa.
他 不仅 英语 说 得 好 ， 而且 汉语 说 得 也 不错 。 | Tā bùjǐn Yīngyǔ shuō de hǎo, érqiě Hànyǔ shuō de yě búcuò. | Anh ấy không những nói tốt tiếng Anh, mà còn nói tiếng Trung không tệ.
他 不仅 去 过 中国 ， 也 去 过 韩国 。 | Tā bùjǐn qù guo Zhōngguó, yě qù guo Hánguó. | Anh ấy không những đã đi Trung Quốc mà còn đi Hàn Quốc nữa.
我 不仅 喜欢 踢 足球 ， 也 喜欢 游泳 。 | Wǒ bùjǐn xǐhuan tī zúqiú, yě xǐhuan yóuyǒng. | Tôi không chỉ thích chơi bóng đá mà còn thích bơi lội.
云南 不仅 风景 很 美 ， 而且 人 也 非常 热情 。 | Yúnnán bùjǐn fēngjǐng hěn měi, érqiě rén yě fēicháng rèqíng. | Vân Nam không chỉ phong cảnh đẹp mà người dân còn rất nhiệt tình.
不仅 你 看 过 ， 我 也 看 过 。 | Bùjǐn nǐ kàn guo, wǒ yě kàn guo. | Không những bạn đã xem, tôi cũng đã xem rồi.
我 喜欢 游泳 ， 妹妹 也 喜欢 游泳 。 | Wǒ xǐhuan yóuyǒng, mèimei yě xǐhuan yóuyǒng. | Tôi thích bơi lội, và em gái tôi cũng thích bơi lội.
不仅 北京 风景 很 美 ， 云南 风景 也 很 美 。 | Bùjǐn Běijīng fēngjǐng hěn měi, Yúnnán fēngjǐng yě hěn měi. | Không những Bắc Kinh phong cảnh rất đẹp, mà Vân Nam phong cảnh cũng rất đẹp.
李 老师 不仅 喜欢 看 电影 ， 也 喜欢 听 音乐 。 | Lǐ lǎoshī bùjǐn xǐhuan kàn diànyǐng, yě xǐhuan tīng yīnyuè. | Thầy Lý không những thích xem phim mà còn thích nghe nhạc.
不仅 我 会 做 中国 菜 ， 而且 我 朋友 也 会 做 。 | Bùjǐn wǒ huì zuò Zhōngguó cài, érqiě wǒ péngyou yě huì zuò. | Không những tôi biết nấu món Trung Quốc, mà bạn tôi cũng biết nấu.
听说 你 男朋友 李 进 跟 你 是 一 个 学校 的 ， 是 你 同学 吗 ？ | Tīngshuō nǐ nánpéngyou Lǐ Jìn gēn nǐ shì yí ge xuéxiào de, shì nǐ tóngxué ma? | Nghe nói bạn trai Lý Tiến của bạn học cùng trường với bạn, là bạn học của bạn à?
是 的 ， 他 学 的 是 新闻 ， 我 学 的 是 法律 ， | Shì de, tā xué de shì xīnwén, wǒ xué de shì fǎlǜ, | Đúng vậy, anh ấy học báo chí, tôi học luật,
我 和 他 不 是 一 个 班 。 | wǒ hé tā bú shì yí ge bān. | tôi và anh ấy không cùng một lớp.
那 你们 俩 是 怎么 认识 的 ？ | Nà nǐmen liǎ shì zěnme rènshi de? | Vậy hai bạn quen nhau thế nào?
我们 是 在 一 次 足球 比赛 中 认识 的 。 | Wǒmen shì zài yí cì zúqiú bǐsài zhōng rènshi de. | Chúng tôi quen nhau trong một trận bóng đá.
我们 班 跟 他们 班 比赛 ， 他 一 个 人 踢进 两 个 球 ， | Wǒmen bān gēn tāmen bān bǐsài, tā yí ge rén tījìn liǎng ge qiú, | Lớp tôi đấu với lớp anh ấy, một mình anh ấy ghi hai bàn,
我 对 他 印象 很 深 ， 后来 就 慢慢 熟悉 了 。 | wǒ duì tā yìnxiàng hěn shēn, hòulái jiù mànmàn shúxi le. | tôi rất ấn tượng với anh ấy, sau đó thì dần dần quen thân.
你 为什么 喜欢 他 ？ | Nǐ wèishénme xǐhuan tā? | Vì sao bạn thích anh ấy?
他 不仅 足球 踢 得 好 ， 性格 也 不错 。 | Tā bùjǐn zúqiú tī de hǎo, xìnggé yě búcuò. | Anh ấy không những đá bóng giỏi mà tính cách cũng tốt.
这 件 衣服 很 适合 你 。 | Zhè jiàn yīfu hěn shìhé nǐ. | Bộ đồ này rất hợp với bạn.
这 件 工作 对 你 很 合适 。 | Zhè jiàn gōngzuò duì nǐ hěn héshì. | Công việc này đối với bạn rất phù hợp.
这个 工作 很 适合 我 。 | Zhège gōngzuò hěn shìhé wǒ. | Công việc này rất phù hợp với tôi.
这样 做 很 合适 。 | Zhèyàng zuò hěn héshì. | Làm như vậy rất phù hợp.
这 件 衣服 大小 很 合适 ， 穿着 很 舒服 。 | Zhè jiàn yīfu dàxiǎo hěn héshì, chuānzhe hěn shūfu. | Kích thước của chiếc áo này rất vừa vặn và mặc rất thoải mái.
真 的 吗 ？ 你 在 开玩笑 吧 ？ | Zhēn de ma? Nǐ zài kāi wánxiào ba? | Thật không? Bạn đang nói đùa hả?
我 没有 开玩笑 ， 这 是 真 的 。 | Wǒ méiyǒu kāi wánxiào, zhè shì zhēn de. | Tôi không có đùa, đây là thật đó.
是 的 ， 我 在 开玩笑 。 | Shì de, wǒ zài kāi wánxiào. | Đúng vậy, tôi đang đùa.
别 跟 我 开玩笑 。 | Bié gēn wǒ kāi wánxiào. | Đừng có đùa với tôi.
天 冷 了 ， 你 最好 多 穿 点 衣服 。 | Tiān lěng le, nǐ zuìhǎo duō chuān diǎn yīfu. | Trời lạnh rồi, bạn tốt nhất mặc nhiều đồ hơn một chút.
你 学习 得 那么 好 ， 最好 去 中国 留学 。 | Nǐ xuéxí de nàme hǎo, zuìhǎo qù Zhōngguó liúxué. | Bạn học tốt như vậy, tốt nhất đi Trung Quốc du học.
我 从来 不 喝 咖啡 。 | Wǒ cónglái bù hē kāfēi. | Tôi từ trước tới giờ không uống cà phê.
我 从来 没 去 过 北京 。 | Wǒ cónglái méi qù guo Běijīng. | Tôi từ trước tới giờ chưa từng đi Bắc Kinh.
这 家 面馆 从来 只 卖 一 种 东西 ： 牛肉面 。 | Zhè jiā miànguǎn cónglái zhǐ mài yì zhǒng dōngxi: niúròumiàn. | Quán mì này từ trước tới nay chỉ bán một món: mì bò.
他 这个 人 从来 都 这么 热情 。 | Tā zhège rén cónglái dōu zhème rèqíng. | Con người anh ấy từ trước tới nay đều nhiệt tình như vậy.
我 中午 从来 不 睡觉 。 | Wǒ zhōngwǔ cónglái bú shuìjiào. | Từ trước tới giờ tôi không ngủ trưa.
我 从来 不 迟到 。 | Wǒ cónglái bù chídào. | Tôi từ trước tới giờ không đi trễ.
我 从来 没 迟到 过 。 | Wǒ cónglái méi chídào guo. | Tôi chưa bao giờ đi trễ.
很 多 人 一 回家 就 把 门 一 关 ， 从来 不 跟 邻居 聊天 ， | Hěn duō rén yì huíjiā jiù bǎ mén yì guān, cónglái bù gēn línjū liáotiān, | Rất nhiều người vừa về nhà là đóng cửa lại, không bao giờ trò chuyện với hàng xóm,
住 了 几 年 还 不 知道 邻居 姓 什么 。 | zhù le jǐ nián hái bù zhīdào línjū xìng shénme. | ở mấy năm rồi vẫn không biết hàng xóm họ gì.
我 经常 在 电梯 遇到 她 ， 可能 她 也 在 这 座 大楼 里 上班 。 | Wǒ jīngcháng zài diàntī yùdào tā, kěnéng tā yě zài zhè zuò dàlóu li shàngbān. | Tôi thường gặp cô ấy trong thang máy, có lẽ cô ấy cũng làm việc ở tòa nhà này.
但是 我们 从来 没 跟 对方 说 过 话 。 | Dànshì wǒmen cónglái méi gēn duìfāng shuō guo huà. | Nhưng chúng tôi chưa bao giờ nói chuyện với nhau.
你 丈夫 说话 真 有意思 ！ | Nǐ zhàngfu shuōhuà zhēn yǒu yìsi! | Chồng bạn nói chuyện thú vị thật!
他 从来 都 这样 的 。 | Tā cónglái dōu zhèyàng de. | Anh ấy từ trước tới nay đều như vậy.
李 老师 ， 我 下 个 月 5号 就 要 结婚 了 。 | Lǐ lǎoshī, wǒ xià ge yuè wǔ hào jiù yào jiéhūn le. | Thầy Lý, mùng 5 tháng sau em sẽ kết hôn.
你 是 在 开玩笑 吧 ？ 你们 不 是 才 认识 一 个 月 ？ | Nǐ shì zài kāi wánxiào ba? Nǐmen bú shì cái rènshi yí ge yuè? | Em đang nói đùa phải không? Chẳng phải hai em mới quen nhau một tháng sao?
虽然 我们 认识 的 时间 不 长 ， 但 我 从来 没 这么 快乐 过 。 | Suīrán wǒmen rènshi de shíjiān bù cháng, dàn wǒ cónglái méi zhème kuàilè guo. | Tuy chúng em quen nhau chưa lâu, nhưng em chưa bao giờ vui như vậy.
两 个 人 在 一起 ， 最好 能 有 共同 的 兴趣 和 爱好 。 | Liǎng ge rén zài yìqǐ, zuìhǎo néng yǒu gòngtóng de xìngqù hé àihào. | Hai người ở bên nhau, tốt nhất nên có hứng thú và sở thích chung.
我们 有 很 多 共同 的 爱好 ， 经常 一起 打球 、 唱歌 、 做菜 。 | Wǒmen yǒu hěn duō gòngtóng de àihào, jīngcháng yìqǐ dǎqiú, chànggē, zuòcài. | Chúng em có nhiều sở thích chung, thường cùng nhau chơi bóng, hát, nấu ăn.
看来 你 真 的 找到 适合 你 的 人 了 。 | Kànlái nǐ zhēn de zhǎodào shìhé nǐ de rén le. | Xem ra em đã thực sự tìm được người phù hợp với mình rồi.
祝 你们 幸福 。 | Zhù nǐmen xìngfú. | Chúc các bạn hạnh phúc.
我 做完 作业 了 。 | Wǒ zuòwán zuòyè le. | Tôi làm bài xong rồi.
我 刚 做完 作业 。 | Wǒ gāng zuòwán zuòyè. | Tôi vừa mới làm bài xong.
我 上午 刚 借 那 本 书 ， 怎么 找 不 到 了 ？ | Wǒ shàngwǔ gāng jiè nà běn shū, zěnme zhǎo bu dào le? | Buổi sáng tôi vừa mới mượn cuốn sách đó, sao tìm không thấy?
我 刚 从 会议室 过来 ， 怎么 一 个 人 也 没有 ？ | Wǒ gāng cóng huìyìshì guòlái, zěnme yí ge rén yě méiyǒu? | Tôi vừa mới từ phòng họp qua đây, sao một người cũng không thấy?
我们 刚 认识 一 个 月 。 | Wǒmen gāng rènshi yí ge yuè. | Chúng tôi vừa mới quen nhau một tháng.
我 刚 到 时 不 是 很 习惯 这里 的 生活 ， 现在 好 多 了 。 | Wǒ gāng dào shí bú shì hěn xíguàn zhèlǐ de shēnghuó, xiànzài hǎo duō le. | Lúc mới đến tôi không quen cuộc sống ở đây lắm, bây giờ đỡ nhiều rồi.
虽然 他 刚 学习 汉语 ， 但是 说 得 很 好 。 | Suīrán tā gāng xuéxí Hànyǔ, dànshì shuō de hěn hǎo. | Tuy anh ấy mới học tiếng Trung, nhưng nói rất tốt.
听说 您 跟 妻子 结婚 快 二十 年 了 ？ | Tīngshuō nín gēn qīzi jiéhūn kuài èrshí nián le? | Nghe nói thầy và vợ kết hôn sắp 20 năm rồi?
到 6月 9号 ， 我们 就 结婚 二十 年 了 。 | Dào liù yuè jiǔ hào, wǒmen jiù jiéhūn èrshí nián le. | Đến ngày 9 tháng 6 là chúng tôi kết hôn được 20 năm.
这么 多 年 ， 我们 的 生活 一直 挺 幸福 的 。 | Zhème duō nián, wǒmen de shēnghuó yìzhí tǐng xìngfú de. | Bao nhiêu năm nay, cuộc sống của chúng tôi vẫn luôn rất hạnh phúc.
我 和 丈夫 刚 结婚 的 时候 ， 每天 都 觉得 很 新鲜 ， | Wǒ hé zhàngfu gāng jiéhūn de shíhou, měitiān dōu juéde hěn xīnxiān, | Tôi và chồng lúc mới kết hôn, mỗi ngày đều cảm thấy rất mới mẻ,
在 一起 有 说 不 完 的 话 。 | zài yìqǐ yǒu shuō bu wán de huà. | ở bên nhau có chuyện nói mãi không hết.
两 个 人 共同 生活 ， 只 有 浪漫 和 新鲜感 是 不 够 的 。 | Liǎng ge rén gòngtóng shēnghuó, zhǐ yǒu làngmàn hé xīnxiāngǎn shì bú gòu de. | Hai người chung sống, chỉ có lãng mạn và cảm giác mới mẻ là không đủ.
你 说 得 对 ！ 我 现在 每天 看到 的 都 是 他 的 缺点 。 | Nǐ shuō de duì! Wǒ xiànzài měitiān kàndào de dōu shì tā de quēdiǎn. | Anh nói đúng! Bây giờ mỗi ngày tôi nhìn thấy đều là khuyết điểm của anh ấy.
两 个 人 在 一起 时间 长 了 ， 就 会 有 很 多 问题 。 | Liǎng ge rén zài yìqǐ shíjiān cháng le, jiù huì yǒu hěn duō wèntí. | Hai người ở bên nhau lâu rồi thì sẽ có rất nhiều vấn đề.
只有 接受 了 他 的 缺点 ， 你们 才 能 更 好 地 一起 生活 。 | Zhǐyǒu jiēshòu le tā de quēdiǎn, nǐmen cái néng gèng hǎo de yìqǐ shēnghuó. | Chỉ khi chấp nhận khuyết điểm của anh ấy, hai người mới có thể chung sống tốt hơn.
你 应该 多 回家 看看 老人 ， | Nǐ yīnggāi duō huíjiā kànkan lǎorén, | Bạn nên về nhà thăm người già nhiều hơn,
即使 只 是 跟 他们 吃吃饭 、 聊聊天 ， 他们 也 会 觉得 很 幸福 。 | jíshǐ zhǐ shì gēn tāmen chīchifàn, liáoliaotiān, tāmen yě huì juéde hěn xìngfú. | cho dù chỉ là ăn cơm, trò chuyện với họ, họ cũng sẽ cảm thấy rất hạnh phúc.`},
{id:'bai-2-ban-chan-chinh', nhom:'HSK 4', ten:'Bài 2: Người bạn chân chính', tu:`
适应 | shìyìng | thích nghi
习惯 | xíguàn | thói quen, quen với
交 | jiāo | kết giao; nộp, giao
平时 | píngshí | lúc thường, ngày thường
逛 | guàng | đi dạo
短信 | duǎnxìn | tin nhắn
正好 | zhènghǎo | đúng lúc, gặp dịp, vừa vặn
聚会 | jùhuì | gặp gỡ, cuộc họp mặt
联系 | liánxì | liên hệ
差不多 | chàbuduō | gần như, hầu như
专门 | zhuānmén | đặc biệt, riêng biệt
毕业 | bìyè | tốt nghiệp
麻烦 | máfan | làm phiền
好像 | hǎoxiàng | giống như, dường như
重新 | chóngxīn | lần nữa, lại một lần nữa
尽管 | jǐnguǎn | cho dù, mặc dù
虽然 | suīrán | mặc dù, tuy
即使 | jíshǐ | cho dù, dù cho
及时 | jíshí | kịp lúc, kịp thời
真正 | zhēnzhèng | chân chính, thật sự
友谊 | yǒuyì | tình bạn
丰富 | fēngfù | phong phú, làm phong phú
无聊 | wúliáo | vô vị, nhàm chán
讨厌 | tǎoyàn | ghét, không thích
却 | què | lại, nhưng mà
周围 | zhōuwéi | xung quanh
交流 | jiāoliú | giao lưu, trao đổi
理解 | lǐjiě | hiểu
行为 | xíngwéi | hành vi
镜子 | jìngzi | gương soi
而 | ér | mà, trong khi đó (chỉ sự tương phản)
当 | dāng | khi
困难 | kùnnan | khó khăn
陪 | péi | đi cùng, ở bên cạnh
上海 | Shànghǎi | Thượng Hải`, cum:`
真正 的 朋友 | zhēnzhèng de péngyou | người bạn chân chính
不 太 适应 | bú tài shìyìng | không thích nghi lắm
慢慢 适应 | mànmàn shìyìng | từ từ thích nghi
不 适应 | bú shìyìng | không thích nghi
交 朋友 | jiāo péngyou | kết bạn
交 作业 | jiāo zuòyè | nộp bài tập về nhà
交 水费 | jiāo shuǐfèi | đóng tiền nước
交 电费 | jiāo diànfèi | đóng tiền điện
逛 公园 | guàng gōngyuán | dạo công viên
逛 书店 | guàng shūdiàn | dạo nhà sách
发 一 条 短信 | fā yì tiáo duǎnxìn | gửi một tin nhắn
及时 帮助 | jíshí bāngzhù | kịp thời giúp đỡ
及时 发现 | jíshí fāxiàn | kịp thời phát hiện
及时 解决 | jíshí jiějué | kịp thời giải quyết
陪 在 我 身边 | péi zài wǒ shēnbiān | ở bên cạnh tôi`, cau:`
现在 已经 适应 了 。 | Xiànzài yǐjīng shìyìng le. | Bây giờ đã thích nghi rồi.
我们 在 哪儿 都 能 适应 。 | Wǒmen zài nǎr dōu néng shìyìng. | Chúng tôi ở đâu đều có thể thích nghi.
你 喜欢 交 朋友 吗 ？ | Nǐ xǐhuan jiāo péngyou ma? | Bạn thích kết bạn không?
你 平时 几 点 吃 晚饭 ？ | Nǐ píngshí jǐ diǎn chī wǎnfàn? | Bạn bình thường mấy giờ ăn cơm tối?
这 件 衣服 大小 正好 。 | Zhè jiàn yīfu dàxiǎo zhènghǎo. | Bộ đồ này kích thước vừa vặn.`},
{id:'bai-3-an-tuong', nhom:'HSK 4', ten:'Bài 3: Ấn tượng của giám đốc đối với tôi rất tốt', tu:`
印象 | yìnxiàng | ấn tượng
紧张 | jǐnzhāng | hồi hộp, căng thẳng, lo lắng
信心 | xìnxīn | lòng tin, sự tự tin
能力 | nénglì | năng lực, khả năng
招聘 | zhāopìn | tuyển dụng
招聘者 | zhāopìnzhě | nhà tuyển dụng
应聘 | yìngpìn | xin việc, ứng tuyển
应聘者 | yìngpìnzhě | người xin việc
面试 | miànshì | phỏng vấn
照片 | zhàopiàn | bức ảnh
提供 | tígōng | cung cấp
提高 | tígāo | nâng cao
机会 | jīhuì | cơ hội
负责 | fùzé | phụ trách, chịu trách nhiệm
本来 | běnlái | lúc đầu, vốn là
适应 | shìyìng | thích nghi
应该 | yīnggāi | cần, nên, phải
材料 | cáiliào | tư liệu, tài liệu
饮料 | yǐnliào | đồ uống
符合 | fúhé | phù hợp
通知 | tōngzhī | thông báo, báo tin
律师 | lǜshī | luật sư
法律 | fǎlǜ | pháp luật
专业 | zhuānyè | chuyên ngành
另外 | lìngwài | ngoài ra
收入 | shōurù | thu nhập
工资 | gōngzī | tiền lương
咱们 | zánmen | chúng ta, chúng mình
安排 | ānpái | sắp xếp
首先 | shǒuxiān | trước hết, trước tiên
其次 | qícì | thứ hai, sau đó
正式 | zhèngshì | chính thức, trang trọng
留 | liú | để lại
其实 | qíshí | thật ra
诚实 | chéngshí | thành thật
改变 | gǎibiàn | thay đổi
感觉 | gǎnjué | cảm giác, cảm nghĩ
判断 | pànduàn | phán đoán, nhận xét, đánh giá
顾客 | gùkè | khách hàng
照顾 | zhàogù | chăm sóc
准时 | zhǔnshí | đúng giờ
不管 | bùguǎn | bất kể, bất luận
尽管 | jǐnguǎn | cho dù, mặc dù
与 | yǔ | với, và
约会 | yuēhuì | hẹn gặp, hẹn hò
补充 | bǔchōng | bổ sung
服装 | fúzhuāng | trang phục
反对 | fǎnduì | phản đối`, cum:`
工作 能力 | gōngzuò nénglì | năng lực làm việc
工作 机会 | gōngzuò jīhuì | cơ hội việc làm
提供 工作 机会 | tígōng gōngzuò jīhuì | tạo cơ hội việc làm
正式 的 衣服 | zhèngshì de yīfu | quần áo chỉnh tề
对 自己 有 信心 | duì zìjǐ yǒu xìnxīn | tự tin vào bản thân
留下 好 的 印象 | liúxià hǎo de yìnxiàng | để lại ấn tượng tốt
第一 印象 | dì yī yìnxiàng | ấn tượng đầu tiên
法律 专业 | fǎlǜ zhuānyè | chuyên ngành pháp luật`, cau:`
经理 对 我 印象 不错 。 | Jīnglǐ duì wǒ yìnxiàng búcuò. | Ấn tượng của giám đốc đối với tôi rất tốt.
你 要 对 自己 有 信心 。 | Nǐ yào duì zìjǐ yǒu xìnxīn. | Bạn phải có niềm tin đối với bản thân.
他 的 工作 能力 不错 。 | Tā de gōngzuò nénglì búcuò. | Năng lực làm việc của anh ấy không tệ.
小明 负责 准备 明天 开会 的 材料 。 | Xiǎo Míng fùzé zhǔnbèi míngtiān kāihuì de cáiliào. | Tiểu Minh phụ trách chuẩn bị tài liệu cho cuộc họp ngày mai.
我们 要 对 自己 的 学习 负责 。 | Wǒmen yào duì zìjǐ de xuéxí fùzé. | Chúng ta phải có trách nhiệm với việc học của mình.
你 上午 的 面试 怎么样 ？ | Nǐ shàngwǔ de miànshì zěnmeyàng? | Buổi sáng bạn phỏng vấn thế nào?
还 可以 ， 他们 问 的 问题 都 挺 容易 的 ， | Hái kěyǐ, tāmen wèn de wèntí dōu tǐng róngyì de, | Cũng tạm được, câu hỏi của họ đều khá dễ,
就 是 我 有点儿 紧张 。 | jiù shì wǒ yǒudiǎnr jǐnzhāng. | chỉ là tôi có chút căng thẳng.
面试 的 时候 ， 一定 要 对 自己 有 信心 ， | Miànshì de shíhou, yídìng yào duì zìjǐ yǒu xìnxīn, | Lúc phỏng vấn, nhất định phải tự tin vào bản thân,
要 相信 自己 的 能力 。 | yào xiāngxìn zìjǐ de nénglì. | phải tin tưởng năng lực của mình.
3月 15号 上午 8点 在 学校 体育馆 还 有 一 个 招聘会 ， 你 去 吗 ？ | Sān yuè shíwǔ hào shàngwǔ bā diǎn zài xuéxiào tǐyùguǎn hái yǒu yí ge zhāopìnhuì, nǐ qù ma? | 8 giờ sáng ngày 15 tháng 3 ở nhà thể chất của trường còn có một hội tuyển dụng, bạn đi không?
我 还 没 决定 呢 。 | Wǒ hái méi juédìng ne. | Tôi vẫn chưa quyết định.
听说 这 次 招聘会 提供 的 工作 机会 很 多 ， | Tīngshuō zhè cì zhāopìnhuì tígōng de gōngzuò jīhuì hěn duō, | Nghe nói hội tuyển dụng lần này có rất nhiều cơ hội việc làm,
我们 一起 去 看看 吧 。 | wǒmen yìqǐ qù kànkan ba. | chúng ta cùng đi xem thử nhé.
这 次 招聘 不 是 小 李 负责 吗 ？ | Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma? | Lần tuyển dụng này không phải Tiểu Lý phụ trách sao?
本来 是 小 李 负责 的 ， 但是 他 突然 生病 住院 了 ， | Běnlái shì Xiǎo Lǐ fùzé de, dànshì tā tūrán shēngbìng zhùyuàn le, | Vốn là Tiểu Lý phụ trách, nhưng anh ấy đột nhiên ốm nhập viện rồi,
所以 就 交给 我 来 做 了 。 | suǒyǐ jiù jiāogěi wǒ lái zuò le. | nên đã giao cho tôi làm.
这 次 应聘 的 人 多 吗 ？ | Zhè cì yìngpìn de rén duō ma? | Lần này người ứng tuyển đông không?
经理 ， 这 次 来 应聘 的 一共 15 人 。 | Jīnglǐ, zhè cì lái yìngpìn de yígòng shíwǔ rén. | Giám đốc, lần này tổng cộng 15 người đến ứng tuyển.
经过 笔试 和 面试 ， 有 两 个 不错 。 | Jīngguò bǐshì hé miànshì, yǒu liǎng ge búcuò. | Qua thi viết và phỏng vấn, có hai người khá tốt.
这 是 他们 的 材料 ， 您 看看 。 | Zhè shì tāmen de cáiliào, nín kànkan. | Đây là tài liệu của họ, anh xem đi.
这 两 个 人 的 能力 都 比较 符合 我们 的 要求 。 | Zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú. | Năng lực của hai người này đều khá phù hợp yêu cầu của chúng ta.
你 通知 他们 下 周一 上午 九 点 来 我 办公室 吧 。 | Nǐ tōngzhī tāmen xià zhōuyī shàngwǔ jiǔ diǎn lái wǒ bàngōngshì ba. | Cậu thông báo cho họ 9 giờ sáng thứ hai tuần sau đến văn phòng tôi nhé.
好 的 ， 那 我 马上 跟 他们 联系 。 | Hǎo de, nà wǒ mǎshàng gēn tāmen liánxì. | Vâng, thế tôi lập tức liên hệ với họ.
好久 不 见 了 ！ 大学 毕业 后 就 没 联系 了 ， | Hǎojiǔ bú jiàn le! Dàxué bìyè hòu jiù méi liánxì le, | Lâu lắm không gặp! Sau khi tốt nghiệp đại học thì không liên lạc nữa,
你 现在 在 哪儿 工作 呢 ？ | nǐ xiànzài zài nǎr gōngzuò ne? | bạn bây giờ làm việc ở đâu?
我 一 毕业 就 去 上海 当 律师 了 。 | Wǒ yí bìyè jiù qù Shànghǎi dāng lǜshī le. | Tôi vừa tốt nghiệp liền đi Thượng Hải làm luật sư.
你 对 现在 的 工作 一定 非常 满意 吧 ？ | Nǐ duì xiànzài de gōngzuò yídìng fēicháng mǎnyì ba? | Bạn nhất định vô cùng hài lòng với công việc hiện tại phải không?
我 很 喜欢 现在 的 工作 ， 因为 我 学 的 就 是 法律 专业 ， | Wǒ hěn xǐhuan xiànzài de gōngzuò, yīnwèi wǒ xué de jiù shì fǎlǜ zhuānyè, | Tôi rất thích công việc hiện tại, bởi vì tôi học chính là chuyên ngành pháp luật,
而且 同事们 都 喜欢 我 。 | érqiě tóngshìmen dōu xǐhuan wǒ. | hơn nữa các đồng nghiệp đều thích tôi.
另外 ， 收入 也 不错 。 | Lìngwài, shōurù yě búcuò. | Ngoài ra, thu nhập cũng tốt.
星期天 咱们 同学 聚会 ， 你 能 来 参加 吗 ？ | Xīngqītiān zánmen tóngxué jùhuì, nǐ néng lái cānjiā ma? | Chủ nhật chúng ta họp mặt bạn học, bạn có thể đến tham gia không?
虽然 这 次 来 北京 ， 时间 安排 得 很 紧张 ， | Suīrán zhè cì lái Běijīng, shíjiān ānpái de hěn jǐnzhāng, | Mặc dù lần này đến Bắc Kinh, thời gian sắp xếp rất kín,
但是 一定 借 这 次 机会 去 跟 大家 见见面 。 | dànshì yídìng jiè zhè cì jīhuì qù gēn dàjiā jiànjianmiàn. | nhưng nhất định mượn cơ hội lần này đi gặp mặt mọi người.
面试 的 时候 ， 经理 对 我 印象 不错 ， | Miànshì de shíhou, jīnglǐ duì wǒ yìnxiàng búcuò, | Lúc phỏng vấn, ấn tượng của giám đốc đối với tôi rất tốt,
还 通知 我 明天 就 可以 上班 了 。 | hái tōngzhī wǒ míngtiān jiù kěyǐ shàngbān le. | còn thông báo tôi ngày mai có thể đi làm ngay.
真 没 想到 ， 找 工作 这么 顺利 。 | Zhēn méi xiǎngdào, zhǎo gōngzuò zhème shùnlì. | Thật không ngờ, tìm việc thuận lợi như vậy.
你 想 知道 面试 需要 注意 什么 吗 ？ | Nǐ xiǎng zhīdào miànshì xūyào zhùyì shénme ma? | Bạn muốn biết phỏng vấn cần chú ý những gì không?
首先 ， 要 穿 正式 的 衣服 ， | Shǒuxiān, yào chuān zhèngshì de yīfu, | Đầu tiên, phải mặc quần áo trang trọng,
这 会 给 面试者 留下 一 个 好 的 印象 ， | zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng, | điều này sẽ để lại ấn tượng tốt cho người phỏng vấn,
让 他 觉得 你 是 一 个 认真 的 人 。 | ràng tā juéde nǐ shì yí ge rènzhēn de rén. | để người ta cảm thấy bạn là một người nghiêm túc.
其次 ， 应聘 时 不要 紧张 。 | Qícì, yìngpìn shí búyào jǐnzhāng. | Thứ hai, lúc ứng tuyển đừng căng thẳng.
回答 问题 时 ， 说 得 不要 太 快 ， 声音 也 不要 太 小 ， | Huídá wèntí shí, shuō de búyào tài kuài, shēngyīn yě búyào tài xiǎo, | Lúc trả lời câu hỏi đừng nói quá nhanh, giọng nói cũng không nên quá nhỏ,
要 相信 自己 有 能力 做 好 。 | yào xiāngxìn zìjǐ yǒu nénglì zuò hǎo. | phải tin tưởng bản thân có năng lực làm tốt.
当然 ， 最 重要 的 是 回答 问题 要 诚实 。 | Dāngrán, zuì zhòngyào de shì huídá wèntí yào chéngshí. | Đương nhiên, quan trọng nhất là trả lời câu hỏi phải thành thật.
第一 印象 就 是 在 第一 次 见面 时 给 别人 留下 的 印象 。 | Dì yī yìnxiàng jiù shì zài dì yī cì jiànmiàn shí gěi biérén liúxià de yìnxiàng. | Ấn tượng đầu tiên chính là ấn tượng để lại cho người khác khi lần đầu gặp mặt.
虽然 第一 印象 不 总是 对 的 ， 但 如果 想 改变 却 很 困难 。 | Suīrán dì yī yìnxiàng bù zǒngshì duì de, dàn rúguǒ xiǎng gǎibiàn què hěn kùnnan. | Mặc dù ấn tượng đầu tiên không phải luôn đúng, nhưng nếu muốn thay đổi lại rất khó.
你 给 别人 的 第一 印象 会 影响 他们 以后 对 你 的 感觉 和 判断 。 | Nǐ gěi biérén de dì yī yìnxiàng huì yǐngxiǎng tāmen yǐhòu duì nǐ de gǎnjué hé pànduàn. | Ấn tượng đầu tiên bạn để lại cho người khác sẽ ảnh hưởng đến cảm giác và phán đoán sau này của họ về bạn.
所以 ， 给 第一 次 见面 的 同事 留下 好 的 印象 ， | Suǒyǐ, gěi dì yī cì jiànmiàn de tóngshì liúxià hǎo de yìnxiàng, | Vì vậy, để lại ấn tượng tốt cho đồng nghiệp lần đầu gặp mặt,
以后 的 工作 可能 会 更 顺利 。 | yǐhòu de gōngzuò kěnéng huì gèng shùnlì. | công việc sau này có thể sẽ thuận lợi hơn.
给 第一 次 见面 的 顾客 留下 好 的 印象 ， | Gěi dì yī cì jiànmiàn de gùkè liúxià hǎo de yìnxiàng, | Để lại ấn tượng tốt cho khách hàng lần đầu gặp mặt,
你 可能 卖出 更 多 的 东西 。 | nǐ kěnéng màichū gèng duō de dōngxi. | bạn có thể sẽ bán ra được nhiều thứ hơn.
如果 第一 次 见面 给 别人 留下 像 不 准时 这样 的 坏 印象 ， | Rúguǒ dì yī cì jiànmiàn gěi biérén liúxià xiàng bù zhǔnshí zhèyàng de huài yìnxiàng, | Nếu lần đầu gặp mặt để lại cho người khác ấn tượng xấu như không đúng giờ,
那么 以后 就 很 难 让 别人 相信 你 。 | nàme yǐhòu jiù hěn nán ràng biérén xiāngxìn nǐ. | thế thì sau này sẽ rất khó khiến người khác tin tưởng bạn.
所以 不管 是 上课 、 上班 ， 还是 与 别人 约会 ， 准时 都 非常 重要 。 | Suǒyǐ bùguǎn shì shàngkè, shàngbān, háishi yǔ biérén yuēhuì, zhǔnshí dōu fēicháng zhòngyào. | Vì vậy cho dù là đi học, đi làm, hay hẹn với người khác, đúng giờ đều vô cùng quan trọng.`},
{id:'bai-4-kiem-tien', nhom:'HSK 4', ten:'Bài 4: Đừng quá nôn nóng kiếm tiền', tu:`
提 | tí | nhắc đến; xách, cầm
以为 | yǐwéi | cho rằng, tưởng rằng
份 | fèn | lượng từ cho công việc, báo chí, tài liệu
简历 | jiǎnlì | sơ yếu lý lịch, CV
历史 | lìshǐ | lịch sử
报告 | bàogào | báo cáo
报纸 | bàozhǐ | báo giấy
材料 | cáiliào | tài liệu
告诉 | gàosu | kể, nói cho, báo cho
奖金 | jiǎngjīn | tiền thưởng
工资 | gōngzī | tiền lương
完全 | wánquán | hoàn toàn
符合 | fúhé | phù hợp
适应 | shìyìng | thích nghi
错误 | cuòwù | sai, sai lầm
正确 | zhèngquè | chính xác, đúng
赚钱 | zhuànqián | kiếm tiền (dùng tiền để kiếm tiền)
挣钱 | zhèngqián | kiếm tiền (dùng sức để kiếm tiền)
大部分 | dàbùfen | hầu hết, phần lớn
几乎 | jīhū | hầu như
调查 | diàochá | điều tra, khảo sát
空调 | kōngtiáo | điều hòa
根据 | gēnjù | dựa vào, căn cứ vào
原来 | yuánlái | ban đầu
原因 | yuányīn | nguyên nhân
愿意 | yuànyì | sẵn lòng
计划 | jìhuà | kế hoạch, vạch kế hoạch
项 | xiàng | lượng từ cho kế hoạch, hạng mục
制定 | zhìdìng | lập (kế hoạch)
提前 | tíqián | làm sớm hơn, trước thời hạn
提供 | tígōng | cung cấp
保证 | bǎozhèng | cam đoan, đảm bảo
准时 | zhǔnshí | đúng giờ
按时 | ànshí | đúng hạn
提醒 | tíxǐng | nhắc nhở
要不然 | yàobùrán | nếu không thì
乱 | luàn | lộn xộn, bừa bộn
生意 | shēngyi | việc kinh doanh, buôn bán
谈 | tán | nói chuyện, thảo luận
并 | bìng | dùng trước từ phủ định để nhấn mạnh
积累 | jīlěi | tích lũy
经验 | jīngyàn | kinh nghiệm
知识 | zhīshi | kiến thức
一切 | yíqiè | tất cả (nói chung, không có phạm vi)
所有 | suǒyǒu | tất cả (trong phạm vi nhất định)
按照 | ànzhào | theo
成功 | chénggōng | thành công
顺利 | shùnlì | thuận lợi, suôn sẻ
感谢 | gǎnxiè | cảm ơn
消息 | xiāoxi | tin tức, tin báo
新闻 | xīnwén | tin tức (thời sự)
方法 | fāngfǎ | phương pháp, cách thức
不得不 | bùdébù | buộc phải, không thể không
甚至 | shènzhì | thậm chí
其实 | qíshí | thật ra
责任 | zérèn | trách nhiệm
责任心 | zérènxīn | tinh thần trách nhiệm
成绩 | chéngjì | thành tích`, cum:`
提 箱子 | tí xiāngzi | nhấc vali
提到 那 件 事 | tídào nà jiàn shì | nhắc đến chuyện đó
别 提 了 | bié tí le | đừng nhắc nữa
提 出来 | tí chūlái | nói ra
提 起来 | tí qǐlái | nhấc lên
一 份 工作 | yí fèn gōngzuò | một công việc
一 份 报纸 | yí fèn bàozhǐ | một tập báo
一 份 材料 | yí fèn cáiliào | một tập tài liệu
一 份 简历 | yí fèn jiǎnlì | một bản CV
一 份 报告 | yí fèn bàogào | một bản báo cáo
完全 不 记得 | wánquán bú jìde | hoàn toàn không nhớ
完全 符合 | wánquán fúhé | hoàn toàn phù hợp
完全 适应 | wánquán shìyìng | hoàn toàn thích nghi
完全 错误 | wánquán cuòwù | hoàn toàn sai hết
完全 正确 | wánquán zhèngquè | hoàn toàn đúng hết
陪 在 我 身边 | péi zài wǒ shēnbiān | ở bên cạnh tôi
这 份 调查 | zhè fèn diàochá | khảo sát này
这 项 计划 | zhè xiàng jìhuà | kế hoạch này
原来 的 计划 | yuánlái de jìhuà | kế hoạch ban đầu
五 年 计划 | wǔ nián jìhuà | kế hoạch 5 năm
制定 计划 | zhìdìng jìhuà | lập kế hoạch
计划 去 旅游 | jìhuà qù lǚyóu | kế hoạch đi du lịch
计划 出国 | jìhuà chūguó | kế hoạch đi nước ngoài
提前 半 个 小时 下班 | tíqián bàn ge xiǎoshí xiàbān | tan làm sớm nửa tiếng
提前 完成 | tíqián wánchéng | hoàn thành sớm hơn
提前 两 个 小时 到 机场 | tíqián liǎng ge xiǎoshí dào jīchǎng | đến sân bay sớm hơn 2 tiếng
提前 提供 材料 | tíqián tígōng cáiliào | cung cấp tài liệu sớm hơn
保证 做完 | bǎozhèng zuòwán | đảm bảo làm xong
保证 准时 完成 | bǎozhèng zhǔnshí wánchéng | đảm bảo hoàn thành đúng giờ
别 乱 说 | bié luàn shuō | đừng nói bậy
谈 生意 | tán shēngyi | nói chuyện kinh doanh
做 生意 | zuò shēngyi | làm kinh doanh
积累 经验 | jīlěi jīngyàn | tích lũy kinh nghiệm
积累 知识 | jīlěi zhīshi | tích lũy kiến thức
没 认 出来 | méi rèn chūlái | không nhận ra
手忙脚乱 | shǒumáng jiǎoluàn | chân tay luống cuống
万事 开头 难 | wànshì kāitóu nán | vạn sự khởi đầu nan`, cau:`
不要 太 着急 赚钱 。 | Búyào tài zháojí zhuànqián. | Đừng quá nôn nóng kiếm tiền.
根据 这 次 调查 ， 大部分 年轻人 都 同意 。 | Gēnjù zhè cì diàochá, dàbùfen niánqīngrén dōu tóngyì. | Dựa vào khảo sát lần này, hầu hết người trẻ đều đồng ý.
谢谢 你 提醒 我 ， 要不然 我 忘记 明天 有 考试 。 | Xièxie nǐ tíxǐng wǒ, yàobùrán wǒ wàngjì míngtiān yǒu kǎoshì. | Cảm ơn bạn nhắc nhở tôi, nếu không thì tôi quên ngày mai có kiểm tra.
房间 很 乱 。 | Fángjiān hěn luàn. | Căn phòng rất bừa bộn.
他 一 紧张 就 乱 说话 。 | Tā yì jǐnzhāng jiù luàn shuōhuà. | Anh ấy hễ căng thẳng là nói linh tinh.
我 没 想到 你 的 房间 这么 乱 。 | Wǒ méi xiǎngdào nǐ de fángjiān zhème luàn. | Tôi không ngờ căn phòng của bạn lộn xộn như vậy.
一切 都 顺利 。 | Yíqiè dōu shùnlì. | Tất cả đều thuận lợi.
听说 你 要 换 工作 了 ？ | Tīngshuō nǐ yào huàn gōngzuò le? | Nghe nói bạn sắp đổi công việc rồi?
今年 已经 换 了 三 次 工作 了 吧 ？ | Jīnnián yǐjīng huàn le sān cì gōngzuò le ba? | Năm nay đã đổi công việc 3 lần rồi phải không?
别 提 了 ！ 我 以为 新 工作 比 以前 的 好 ， | Bié tí le! Wǒ yǐwéi xīn gōngzuò bǐ yǐqián de hǎo, | Đừng nhắc nữa! Tôi tưởng công việc mới sẽ tốt hơn trước,
没 想到 还 没有 以前 好 呢 。 | méi xiǎngdào hái méiyǒu yǐqián hǎo ne. | không ngờ còn không tốt bằng trước đây.
上 次 那 份 工作 只 做 了 两 个 月 就 离开 了 。 | Shàng cì nà fèn gōngzuò zhǐ zuò le liǎng ge yuè jiù líkāi le. | Công việc lần trước chỉ làm 2 tháng đã rời đi rồi.
其实 ， 完全 适应 一 个 新 的 工作 需要 一 年 时间 。 | Qíshí, wánquán shìyìng yí ge xīn de gōngzuò xūyào yì nián shíjiān. | Thật ra, hoàn toàn thích nghi với một công việc mới cần thời gian 1 năm.
经常 换 工作 不 一定 好 。 | Jīngcháng huàn gōngzuò bù yídìng hǎo. | Thường xuyên đổi công việc chưa chắc đã tốt.
我 也 明白 ， 但是 那 份 工作 的 收入 太 少 了 ！ | Wǒ yě míngbai, dànshì nà fèn gōngzuò de shōurù tài shǎo le! | Tôi cũng hiểu, nhưng thu nhập của công việc đó ít quá!
你 才 到 新 公司 ， 不要 太 急着 赚钱 。 | Nǐ cái dào xīn gōngsī, búyào tài jízhe zhuànqián. | Bạn mới đến công ty mới, đừng quá vội kiếm tiền.
多 学习 才 是 最 重要 的 。 | Duō xuéxí cái shì zuì zhòngyào de. | Học tập nhiều hơn mới là quan trọng nhất.
我 一定 努力 把 现在 这 份 工作 做 好 。 | Wǒ yídìng nǔlì bǎ xiànzài zhè fèn gōngzuò zuò hǎo. | Tôi nhất định sẽ cố gắng làm tốt công việc hiện tại này.
那 份 调查 还 要 多 长 时间 才 能 做完 ？ | Nà fèn diàochá hái yào duō cháng shíjiān cái néng zuòwán? | Bản điều tra đó còn cần bao lâu mới có thể làm xong?
按 原来 的 计划 应该 是 两 周 ， | Àn yuánlái de jìhuà yīnggāi shì liǎng zhōu, | Theo kế hoạch ban đầu thì cần 2 tuần,
但是 我们 可以 提前 完成 ， 周末 保证 做完 。 | dànshì wǒmen kěyǐ tíqián wánchéng, zhōumò bǎozhèng zuòwán. | nhưng chúng tôi có thể hoàn thành trước, cuối tuần đảm bảo làm xong.
虽然 最近 工作 很 忙 ， 但 你们 也 要 注意 身体 啊 。 | Suīrán zuìjìn gōngzuò hěn máng, dàn nǐmen yě yào zhùyì shēntǐ a. | Mặc dù gần đây công việc rất bận, nhưng các bạn cũng phải chú ý sức khỏe nhé.
现在 有 很 多 事情 等着 我 做 ， | Xiànzài yǒu hěn duō shìqing děngzhe wǒ zuò, | Bây giờ có rất nhiều việc đợi tôi làm,
真 不 知道 该 先 做 哪个 好 。 | zhēn bù zhīdào gāi xiān zuò nǎge hǎo. | thật sự không biết nên làm cái nào trước thì tốt.
每天 早上 我 都 把 当天 计划 要 做 的 事情 写 在 笔记本 上 ， | Měitiān zǎoshang wǒ dōu bǎ dāngtiān jìhuà yào zuò de shìqing xiě zài bǐjìběn shang, | Mỗi buổi sáng tôi đều viết những việc định làm trong ngày vào sổ tay,
提醒 自己 安排 好 时间 。 | tíxǐng zìjǐ ānpái hǎo shíjiān. | nhắc nhở bản thân sắp xếp thời gian cho tốt.
你 也 可以 试试 这样 做 。 | Nǐ yě kěyǐ shìshi zhèyàng zuò. | Bạn cũng có thể thử làm như vậy.
这个 办法 真 不错 ！ | Zhège bànfǎ zhēn búcuò! | Cách này thật sự rất hay!
这样 我 就 不 会 手忙脚乱 了 。 | Zhèyàng wǒ jiù bú huì shǒumáng jiǎoluàn le. | Như vậy tôi sẽ không chân tay luống cuống nữa.
什么 事 让 你 这么 高兴 啊 ？ | Shénme shì ràng nǐ zhème gāoxìng a? | Chuyện gì làm anh vui thế?
我们 和 上 次 那个 公司 的 生意 终于 谈成 了 。 | Wǒmen hé shàng cì nàge gōngsī de shēngyi zhōngyú tánchéng le. | Việc kinh doanh của chúng ta với công ty lần trước cuối cùng đã đàm phán thành công rồi.
你 工作 那么 努力 ， 公司 会 越来越 好 的 。 | Nǐ gōngzuò nàme nǔlì, gōngsī huì yuèláiyuè hǎo de. | Anh làm việc nỗ lực như vậy, công ty sẽ càng ngày càng tốt.
我 原来 以为 做 生意 很 简单 ， | Wǒ yuánlái yǐwéi zuò shēngyi hěn jiǎndān, | Tôi vốn tưởng làm kinh doanh rất đơn giản,
后来 才 发现 其实 并 不 容易 。 | hòulái cái fāxiàn qíshí bìng bù róngyì. | sau này mới phát hiện thực ra không hề dễ dàng.
现在 赚钱 越来越 难 了 。 | Xiànzài zhuànqián yuèláiyuè nán le. | Bây giờ kiếm tiền ngày càng khó.
慢慢 来 ， 万事 开头 难 ， 重要 的 是 要 多 积累 经验 。 | Mànmàn lái, wànshì kāitóu nán, zhòngyào de shì yào duō jīlěi jīngyàn. | Cứ từ từ, vạn sự khởi đầu nan, quan trọng là phải tích lũy thêm kinh nghiệm.
我 相信 经过 我们 大家 的 努力 ， 公司 的 生意 会 越来越 大 ， | Wǒ xiāngxìn jīngguò wǒmen dàjiā de nǔlì, gōngsī de shēngyi huì yuèláiyuè dà, | Tôi tin rằng qua sự nỗ lực của mọi người, việc kinh doanh của công ty sẽ ngày càng lớn,
一切 都 会 好 的 。 | yíqiè dōu huì hǎo de. | tất cả đều sẽ tốt.
我们 今年 的 工作 都 已经 按照 计划 完成 了 。 | Wǒmen jīnnián de gōngzuò dōu yǐjīng ànzhào jìhuà wánchéng le. | Công việc năm nay của chúng ta đều đã hoàn thành theo kế hoạch.
这 段 时间 ， 尽管 工作 很 紧张 ， 中间 也 遇到 了 很 多 困难 ， | Zhè duàn shíjiān, jǐnguǎn gōngzuò hěn jǐnzhāng, zhōngjiān yě yùdào le hěn duō kùnnan, | Khoảng thời gian này, mặc dù công việc rất căng thẳng, ở giữa cũng gặp rất nhiều khó khăn,
但是 因为 有 大家 的 努力 ， 我们 成功 地 解决 了 问题 ， | dànshì yīnwèi yǒu dàjiā de nǔlì, wǒmen chénggōng de jiějué le wèntí, | nhưng vì có sự nỗ lực của mọi người, chúng ta đã giải quyết thành công vấn đề,
顺利 地 完成 了 工作 。 | shùnlì de wánchéng le gōngzuò. | thuận lợi hoàn thành công việc.
非常 感谢 大家 对 我 的 帮助 ！ | Fēicháng gǎnxiè dàjiā duì wǒ de bāngzhù! | Vô cùng cảm ơn sự giúp đỡ của mọi người đối với tôi!
另外 ， 马 经理 让 我 告诉 大家 一 个 好 消息 。 | Lìngwài, Mǎ jīnglǐ ràng wǒ gàosu dàjiā yí ge hǎo xiāoxi. | Ngoài ra, giám đốc Mã bảo tôi nói với mọi người một tin vui.
因为 大家 按时 完成 了 工作 ， | Yīnwèi dàjiā ànshí wánchéng le gōngzuò, | Bởi vì mọi người hoàn thành công việc đúng hạn,
公司 决定 这个 月 给 每 人 多 发 三千 元 奖金 。 | gōngsī juédìng zhège yuè gěi měi rén duō fā sānqiān yuán jiǎngjīn. | công ty quyết định tháng này phát thêm cho mỗi người 3000 tệ tiền thưởng.
感谢 大家 这 三 个 多 月 努力 工作 ， | Gǎnxiè dàjiā zhè sān ge duō yuè nǔlì gōngzuò, | Cảm ơn mọi người hơn 3 tháng nay nỗ lực làm việc,
希望 明年 能 有 更 大 的 成绩 ！ | xīwàng míngnián néng yǒu gèng dà de chéngjì! | hi vọng sang năm có thể có thành tích lớn hơn!
年轻人 刚 开始 工作 的 时候 ， 不要 太 急着 赚钱 ， | Niánqīngrén gāng kāishǐ gōngzuò de shíhou, búyào tài jízhe zhuànqián, | Người trẻ khi mới bắt đầu đi làm, đừng quá vội kiếm tiền,
不要 眼睛 里 只 有 工资 和 奖金 。 | búyào yǎnjing li zhǐ yǒu gōngzī hé jiǎngjīn. | trong mắt đừng chỉ có tiền lương và tiền thưởng.
在 工作 的 前 几 年 ， 重要 的 是 丰富 自己 的 工作 经验 ， | Zài gōngzuò de qián jǐ nián, zhòngyào de shì fēngfù zìjǐ de gōngzuò jīngyàn, | Trong mấy năm đầu đi làm, quan trọng là làm phong phú kinh nghiệm làm việc của mình,
学习 与 同事 交流 的 方法 ， 积累 专业 知识 ， | xuéxí yǔ tóngshì jiāoliú de fāngfǎ, jīlěi zhuānyè zhīshi, | học cách giao lưu với đồng nghiệp, tích lũy kiến thức chuyên môn,
这些 比 收入 重要 多 了 。 | zhèxiē bǐ shōurù zhòngyào duō le. | những điều này quan trọng hơn nhiều so với thu nhập.
但是 很 多 时候 ， 我们 不得不 去 做 一些 自己 不 愿意 做 | Dànshì hěn duō shíhou, wǒmen bùdébù qù zuò yìxiē zìjǐ bú yuànyì zuò | Nhưng rất nhiều lúc, chúng ta buộc phải làm một số việc bản thân không muốn làm,
甚至 是 非常 不 喜欢 的 工作 。 | shènzhì shì fēicháng bù xǐhuan de gōngzuò. | thậm chí là công việc mình vô cùng không thích.
这时 ， 我们 最 需要 的 就 是 对 工作 的 责任心 。 | Zhèshí, wǒmen zuì xūyào de jiù shì duì gōngzuò de zérènxīn. | Lúc này, điều chúng ta cần nhất chính là tinh thần trách nhiệm đối với công việc.
一 个 人 即使 能力 再 高 ， 经验 再 丰富 ， | Yí ge rén jíshǐ nénglì zài gāo, jīngyàn zài fēngfù, | Một người cho dù năng lực cao đến đâu, kinh nghiệm phong phú thế nào,
如果 对 工作 没有 责任心 ， 也 很 难 把 工作 做 好 。 | rúguǒ duì gōngzuò méiyǒu zérènxīn, yě hěn nán bǎ gōngzuò zuò hǎo. | nếu không có tinh thần trách nhiệm với công việc, cũng rất khó làm tốt công việc.`},
{id:'bai-5-mua-sam', nhom:'HSK 4', ten:'Bài 5: Mua sắm, giảm giá', tu:`
家具 | jiājù | đồ dùng trong nhà, đồ nội thất
沙发 | shāfā | ghế sô pha
打折 | dǎzhé | giảm giá
价格 | jiàgé | giá cả
质量 | zhìliàng | chất lượng
肯定 | kěndìng | chắc chắn, nhất định
流行 | liúxíng | phổ biến, được nhiều người ưa chuộng
看上去 | kàn shàngqu | xem có vẻ như
顺便 | shùnbiàn | nhân tiện
顺利 | shùnlì | thuận lợi, suôn sẻ
方便 | fāngbiàn | tiện lợi
便宜 | piányi | rẻ
台 | tái | lượng từ cho máy móc: cái, chiếc
商场 | shāngchǎng | trung tâm thương mại
冰箱 | bīngxiāng | tủ lạnh
光 | guāng | chỉ, riêng
实在 | shízài | quả thực, thật sự
实际 | shíjì | thực tế
制冷 | zhìlěng | làm lạnh, ướp lạnh
效果 | xiàoguǒ | hiệu quả
现金 | xiànjīn | tiền mặt
信用卡 | xìnyòngkǎ | thẻ tín dụng
邀请 | yāoqǐng | mời
葡萄 | pútao | quả nho
艺术 | yìshù | nghệ thuật, có tính nghệ thuật
广告 | guǎnggào | quảng cáo
味道 | wèidào | mùi vị
甜 | tián | ngọt
酸 | suān | chua
苦 | kǔ | đắng
辣 | là | cay
咸 | xián | mặn
优点 | yōudiǎn | ưu điểm
缺点 | quēdiǎn | khuyết điểm
考虑 | kǎolǜ | suy xét, cân nhắc
标准 | biāozhǔn | tiêu chuẩn, chuẩn mực
样子 | yàngzi | kiểu dáng
年龄 | niánlíng | tuổi
浪费 | làngfèi | lãng phí, hoang phí
购物 | gòuwù | mua sắm, mua hàng
尤其 | yóuqí | đặc biệt, nhất là
受到 | shòudào | nhận được
任何 | rènhé | bất cứ, bất kỳ
寄 | jì | gửi`, cum:`
家用 电器 | jiāyòng diànqì | đồ điện gia dụng
木器 家具 | mùqì jiājù | đồ gỗ gia dụng (nội thất)
打 九 折 | dǎ jiǔ zhé | giảm 10% (trả 90% giá gốc)
打 八 折 | dǎ bā zhé | giảm 20% (trả 80% giá gốc)
打 七五 折 | dǎ qīwǔ zhé | giảm 25% (trả 75% giá gốc)
打 五 折 | dǎ wǔ zhé | giảm 50% (trả một nửa giá gốc)
正在 打折 | zhèngzài dǎzhé | đang giảm giá
非常 流行 | fēicháng liúxíng | vô cùng được ưa chuộng
流行 的 颜色 | liúxíng de yánsè | màu sắc được nhiều người ưa chuộng
顺便 去 商店 | shùnbiàn qù shāngdiàn | nhân tiện đi cửa hàng
顺便 买 | shùnbiàn mǎi | nhân tiện mua
顺便 看 | shùnbiàn kàn | nhân tiện xem
制冷 效果 | zhìlěng xiàoguǒ | hiệu quả làm lạnh
制热 效果 | zhìrè xiàoguǒ | hiệu quả làm nóng
没 效果 | méi xiàoguǒ | không hiệu quả
有 效果 | yǒu xiàoguǒ | có hiệu quả
邀请 朋友 来 | yāoqǐng péngyou lái | mời bạn bè đến`, cau:`
你 家 有 沙发 吗 ？ | Nǐ jiā yǒu shāfā ma? | Nhà bạn có sô pha không?
这个 沙发 正在 打折 。 | Zhège shāfā zhèngzài dǎzhé. | Cái sô pha này đang giảm giá.
那个 商店 正在 打折 。 | Nàge shāngdiàn zhèngzài dǎzhé. | Cửa hàng kia đang giảm giá.
这 件 衣服 打折 吗 ？ | Zhè jiàn yīfu dǎzhé ma? | Chiếc áo này có giảm giá không?
这 件 衣服 的 价格 有点 高 。 | Zhè jiàn yīfu de jiàgé yǒudiǎn gāo. | Giá của bộ đồ này hơi cao.
实在 太 热 了 。 | Shízài tài rè le. | Quả thật quá nóng rồi.
实在 想 不 起来 。 | Shízài xiǎng bu qǐlái. | Thật sự nhớ không ra.
我 是 实在 人 。 | Wǒ shì shízài rén. | Tôi là người thật thà.
您 想 买 什么 家具 ？ | Nín xiǎng mǎi shénme jiājù? | Cô muốn mua đồ nội thất gì?
需要 我 为 您 介绍 一下 吗 ？ | Xūyào wǒ wèi nín jièshào yíxià ma? | Cần tôi giới thiệu cho cô một chút không?
谢谢 ， 我 想 买 沙发 。 | Xièxie, wǒ xiǎng mǎi shāfā. | Cảm ơn, tôi muốn mua sô pha.
您 看 这个 沙发 怎么样 ？ | Nín kàn zhège shāfā zěnmeyàng? | Cô xem cái sô pha này thế nào?
现在 正在 打折 ， 比 平时 便宜 了 一千 块 。 | Xiànzài zhèngzài dǎzhé, bǐ píngshí piányi le yìqiān kuài. | Bây giờ đang giảm giá, so với bình thường rẻ hơn 1000 tệ.
价格 还 可以 ， 就 是 不 知道 质量 有 没有 保证 。 | Jiàgé hái kěyǐ, jiù shì bù zhīdào zhìliàng yǒu méiyǒu bǎozhèng. | Giá cả cũng được, nhưng không biết chất lượng có đảm bảo không.
您 放心 ， 质量 肯定 不 “ 打折 ” 。 | Nín fàngxīn, zhìliàng kěndìng bù "dǎzhé". | Cô yên tâm, chất lượng chắc chắn không "giảm giá".
这 种 沙发 是 今年 最 流行 的 。 | Zhè zhǒng shāfā shì jīnnián zuì liúxíng de. | Loại sô pha này là loại thịnh hành nhất năm nay.
有 很 多 种 颜色 可以 选择 ， 您 可以 看 一下 。 | Yǒu hěn duō zhǒng yánsè kěyǐ xuǎnzé, nín kěyǐ kàn yíxià. | Có rất nhiều màu để lựa chọn, cô có thể xem một chút.
这个 蓝色 的 看上去 不错 ， 就 要 这个 吧 。 | Zhège lánsè de kàn shàngqu búcuò, jiù yào zhège ba. | Cái màu xanh này nhìn có vẻ không tệ, lấy cái này đi.
咱 家 的 冰箱 太 旧 了 ， | Zán jiā de bīngxiāng tài jiù le, | Tủ lạnh nhà chúng ta quá cũ rồi,
商场 正好 打折 ， 我们 顺便 也 买 一 台 吧 。 | shāngchǎng zhènghǎo dǎzhé, wǒmen shùnbiàn yě mǎi yì tái ba. | trung tâm thương mại đúng lúc đang giảm giá, chúng ta nhân tiện cũng mua một cái đi.
今天 买 的 东西 太 多 了 。 | Jīntiān mǎi de dōngxi tài duō le. | Hôm nay mua quá nhiều đồ rồi.
再说 ， 这个 月 家里 已经 花 了 五千 多 了 。 | Zàishuō, zhège yuè jiāli yǐjīng huā le wǔqiān duō le. | Hơn nữa, tháng này trong nhà đã tiêu hơn 5000 rồi.
这么 多 ？ 你 不 会 是 记错 了 吧 ？ | Zhème duō? Nǐ bú huì shì jìcuò le ba? | Nhiều vậy à? Anh có phải nhớ nhầm không?
没错 。 上 个 星期 光 买 沙发 就 花 了 两千 多 。 | Méicuò. Shàng ge xīngqī guāng mǎi shāfā jiù huā le liǎngqiān duō. | Không nhầm. Tuần trước riêng mua sô pha đã tiêu mất hơn 2000.
但是 咱 家 的 冰箱 实在 太 旧 了 ， | Dànshì zán jiā de bīngxiāng shízài tài jiù le, | Nhưng tủ lạnh nhà chúng ta thật sự quá cũ rồi,
制冷 效果 也 不 太 好 了 ， 还是 买 个 新 的 吧 。 | zhìlěng xiàoguǒ yě bú tài hǎo le, háishi mǎi ge xīn de ba. | hiệu quả làm lạnh cũng không tốt lắm, vẫn nên mua một cái mới đi.
那 好 吧 ， 我 带 的 现金 不 够 ， 用 你 的 信用卡 吧 。 | Nà hǎo ba, wǒ dài de xiànjīn bú gòu, yòng nǐ de xìnyòngkǎ ba. | Vậy được, tiền mặt anh mang không đủ, dùng thẻ tín dụng của em đi.
李 老师 邀请 咱们 去 他 家 做客 ， | Lǐ lǎoshī yāoqǐng zánmen qù tā jiā zuòkè, | Thầy Lý mời chúng ta đến nhà thầy ấy làm khách,
给 他 带 点儿 什么 礼物 呢 ？ | gěi tā dài diǎnr shénme lǐwù ne? | mang chút quà gì cho thầy ấy được nhỉ?
他 很 喜欢 葡萄酒 ， 我们 就 给 他 买 两 瓶 葡萄酒 吧 。 | Tā hěn xǐhuan pútaojiǔ, wǒmen jiù gěi tā mǎi liǎng píng pútaojiǔ ba. | Thầy ấy rất thích rượu nho, chúng ta mua cho thầy ấy 2 chai rượu nho đi.
可是 这里 有 这么 多 种 ， 你 知道 哪 种 好 吗 ？ | Kěshì zhèlǐ yǒu zhème duō zhǒng, nǐ zhīdào nǎ zhǒng hǎo ma? | Nhưng ở đây có nhiều loại như vậy, em biết loại nào tốt không?
我 觉得 这 种 不错 ， 你 看 它 酒瓶 做 得 都 这么 艺术 。 | Wǒ juéde zhè zhǒng búcuò, nǐ kàn tā jiǔpíng zuò de dōu zhème yìshù. | Em thấy loại này rất tốt, anh xem vỏ chai làm nghệ thuật như vậy.
而且 电视 上 经常 有 它 的 广告 ， 我 想 味道 应该 不错 。 | Érqiě diànshì shang jīngcháng yǒu tā de guǎnggào, wǒ xiǎng wèidào yīnggāi búcuò. | Hơn nữa trên tivi thường xuyên thấy quảng cáo, em nghĩ mùi vị cũng rất tốt.
广告 只 会 介绍 优点 ， 却 不 会 说 它 的 缺点 。 | Guǎnggào zhǐ huì jièshào yōudiǎn, què bú huì shuō tā de quēdiǎn. | Quảng cáo chỉ giới thiệu ưu điểm, mà không nói khuyết điểm của nó.
实际上 ， 有 很 多 东西 并 不 像 广告 上 说 的 那么 好 ， | Shíjìshang, yǒu hěn duō dōngxi bìng bú xiàng guǎnggào shang shuō de nàme hǎo, | Trên thực tế, rất nhiều thứ không hề tốt như quảng cáo nói,
所以 不 能 完全 相信 广告 。 | suǒyǐ bù néng wánquán xiāngxìn guǎnggào. | vì vậy không thể hoàn toàn tin vào quảng cáo.
你 说 的 也 对 。 | Nǐ shuō de yě duì. | Anh nói cũng đúng.`},
{id:'chao-hoi', nhom:'Cơ bản', ten:'Chào hỏi', tu:`
你 | nǐ | bạn
我 | wǒ | tôi
他 | tā | anh ấy
好 | hǎo | tốt, khỏe
您 | nín | ông, bà, ngài (kính trọng)
谢谢 | xièxie | cảm ơn
再见 | zàijiàn | tạm biệt
对不起 | duìbuqǐ | xin lỗi
没关系 | méi guānxi | không sao
老师 | lǎoshī | thầy cô giáo`, cum:`
你 好 | nǐ hǎo | xin chào
早上 好 | zǎoshang hǎo | chào buổi sáng
不 客气 | bú kèqi | không có gì
明天 见 | míngtiān jiàn | hẹn mai gặp`, cau:`
你 好 吗 ？ | Nǐ hǎo ma? | Bạn khỏe không?
我 很 好 ， 谢谢 。 | Wǒ hěn hǎo, xièxie. | Tôi rất khỏe, cảm ơn.
老师 ， 您 好 ！ | Lǎoshī, nín hǎo! | Em chào thầy cô ạ!
对不起 ， 我 来 晚 了 。 | Duìbuqǐ, wǒ lái wǎn le. | Xin lỗi, tôi đến muộn.`},
{id:'gioi-thieu', nhom:'Cơ bản', ten:'Giới thiệu bản thân', tu:`
叫 | jiào | tên là, gọi
名字 | míngzi | tên
是 | shì | là
人 | rén | người
什么 | shénme | cái gì
哪 | nǎ | nào
学生 | xuésheng | học sinh, sinh viên
朋友 | péngyou | bạn bè
越南 | Yuènán | Việt Nam
中国 | Zhōngguó | Trung Quốc`, cum:`
什么 名字 | shénme míngzi | tên gì
越南 人 | Yuènán rén | người Việt Nam
我 的 朋友 | wǒ de péngyou | bạn của tôi
哪 国 人 | nǎ guó rén | người nước nào`, cau:`
你 叫 什么 名字 ？ | Nǐ jiào shénme míngzi? | Bạn tên là gì?
我 是 越南 人 。 | Wǒ shì Yuènán rén. | Tôi là người Việt Nam.
他 是 我 的 朋友 。 | Tā shì wǒ de péngyou. | Anh ấy là bạn của tôi.
认识 你 很 高兴 。 | Rènshi nǐ hěn gāoxìng. | Rất vui được quen bạn.`},
{id:'so-dem', nhom:'Cơ bản', ten:'Số đếm', tu:`
一 | yī | một
二 | èr | hai
三 | sān | ba
四 | sì | bốn
五 | wǔ | năm (số 5)
六 | liù | sáu
七 | qī | bảy
八 | bā | tám
九 | jiǔ | chín
十 | shí | mười
百 | bǎi | trăm
两 | liǎng | hai (đi với lượng từ)`, cum:`
两 个 人 | liǎng ge rén | hai người
三 本 书 | sān běn shū | ba quyển sách
一 百 块 | yìbǎi kuài | một trăm tệ
电话 号码 | diànhuà hàomǎ | số điện thoại`, cau:`
你 今年 多 大 ？ | Nǐ jīnnián duō dà? | Bạn năm nay bao nhiêu tuổi?
我 二十 岁 。 | Wǒ èrshí suì. | Tôi hai mươi tuổi.
你 家 有 几 口 人 ？ | Nǐ jiā yǒu jǐ kǒu rén? | Nhà bạn có mấy người?
我 有 两 个 中国 朋友 。 | Wǒ yǒu liǎng ge Zhōngguó péngyou. | Tôi có hai người bạn Trung Quốc.`},
{id:'gia-dinh', nhom:'Cơ bản', ten:'Gia đình', tu:`
家 | jiā | nhà, gia đình
爸爸 | bàba | bố
妈妈 | māma | mẹ
哥哥 | gēge | anh trai
姐姐 | jiějie | chị gái
弟弟 | dìdi | em trai
妹妹 | mèimei | em gái
爷爷 | yéye | ông nội
奶奶 | nǎinai | bà nội
孩子 | háizi | con, đứa trẻ`, cum:`
我 家 | wǒ jiā | nhà tôi
一 张 照片 | yì zhāng zhàopiàn | một tấm ảnh
没有 孩子 | méiyǒu háizi | không có con
我 爱 你 | wǒ ài nǐ | tôi yêu bạn`, cau:`
这 是 我 妈妈 。 | Zhè shì wǒ māma. | Đây là mẹ tôi.
你 有 哥哥 吗 ？ | Nǐ yǒu gēge ma? | Bạn có anh trai không?
我 没有 妹妹 。 | Wǒ méiyǒu mèimei. | Tôi không có em gái.
我 爸爸 是 医生 。 | Wǒ bàba shì yīshēng. | Bố tôi là bác sĩ.`},
{id:'thoi-gian', nhom:'Cơ bản', ten:'Thời gian', tu:`
今天 | jīntiān | hôm nay
明天 | míngtiān | ngày mai
昨天 | zuótiān | hôm qua
现在 | xiànzài | bây giờ
年 | nián | năm (thời gian)
月 | yuè | tháng
星期 | xīngqī | tuần, thứ
点 | diǎn | giờ
分钟 | fēnzhōng | phút
早上 | zǎoshang | buổi sáng
晚上 | wǎnshang | buổi tối`, cum:`
星期 一 | xīngqī yī | thứ hai
下 个 月 | xià ge yuè | tháng sau
三 点 半 | sān diǎn bàn | ba giờ rưỡi
每 天 早上 | měi tiān zǎoshang | mỗi buổi sáng`, cau:`
现在 几 点 ？ | Xiànzài jǐ diǎn? | Bây giờ mấy giờ?
今天 星期 几 ？ | Jīntiān xīngqī jǐ? | Hôm nay thứ mấy?
我 早上 七 点 起床 。 | Wǒ zǎoshang qī diǎn qǐchuáng. | Tôi thức dậy lúc bảy giờ sáng.
明天 是 我 的 生日 。 | Míngtiān shì wǒ de shēngrì. | Ngày mai là sinh nhật của tôi.`},
{id:'an-uong', nhom:'Cơ bản', ten:'Ăn uống', tu:`
吃 | chī | ăn
喝 | hē | uống
水 | shuǐ | nước
茶 | chá | trà
咖啡 | kāfēi | cà phê
米饭 | mǐfàn | cơm
面条 | miàntiáo | mì sợi
菜 | cài | món ăn, rau
水果 | shuǐguǒ | trái cây
好吃 | hǎochī | ngon`, cum:`
一 杯 茶 | yì bēi chá | một cốc trà
吃 饭 | chī fàn | ăn cơm
中国 菜 | Zhōngguó cài | món ăn Trung Quốc
太 好吃 了 | tài hǎochī le | ngon quá`, cau:`
你 想 吃 什么 ？ | Nǐ xiǎng chī shénme? | Bạn muốn ăn gì?
我 想 喝 一 杯 咖啡 。 | Wǒ xiǎng hē yì bēi kāfēi. | Tôi muốn uống một cốc cà phê.
这 个 菜 很 好吃 。 | Zhè ge cài hěn hǎochī. | Món này rất ngon.
服务员 ， 买单 ！ | Fúwùyuán, mǎidān! | Phục vụ ơi, tính tiền!`},
{id:'mua-sam', nhom:'Cơ bản', ten:'Mua sắm', tu:`
买 | mǎi | mua
卖 | mài | bán
钱 | qián | tiền
贵 | guì | đắt
便宜 | piányi | rẻ
大 | dà | to, lớn
小 | xiǎo | nhỏ
衣服 | yīfu | quần áo
商店 | shāngdiàn | cửa hàng
多少 | duōshao | bao nhiêu`, cum:`
多少 钱 | duōshao qián | bao nhiêu tiền
太 贵 了 | tài guì le | đắt quá
买 东西 | mǎi dōngxi | mua đồ
一 件 衣服 | yí jiàn yīfu | một chiếc áo`, cau:`
这 个 多少 钱 ？ | Zhè ge duōshao qián? | Cái này bao nhiêu tiền?
可以 便宜 一点儿 吗 ？ | Kěyǐ piányi yìdiǎnr ma? | Có thể rẻ hơn một chút không?
我 想 买 一 件 衣服 。 | Wǒ xiǎng mǎi yí jiàn yīfu. | Tôi muốn mua một chiếc áo.
有 没有 大 一点儿 的 ？ | Yǒu méiyǒu dà yìdiǎnr de? | Có cái nào to hơn một chút không?`},
{id:'di-lai', nhom:'Cơ bản', ten:'Đi lại, hỏi đường', tu:`
去 | qù | đi
来 | lái | đến
车 | chē | xe
飞机 | fēijī | máy bay
火车站 | huǒchēzhàn | ga tàu hỏa
路 | lù | đường
左边 | zuǒbian | bên trái
右边 | yòubian | bên phải
前面 | qiánmiàn | phía trước
远 | yuǎn | xa
近 | jìn | gần`, cum:`
在 哪儿 | zài nǎr | ở đâu
坐 飞机 | zuò fēijī | đi máy bay
往 左 拐 | wǎng zuǒ guǎi | rẽ trái
一直 走 | yìzhí zǒu | đi thẳng`, cau:`
洗手间 在 哪儿 ？ | Xǐshǒujiān zài nǎr? | Nhà vệ sinh ở đâu?
火车站 怎么 走 ？ | Huǒchēzhàn zěnme zǒu? | Đến ga tàu hỏa đi thế nào?
我 坐 出租车 去 机场 。 | Wǒ zuò chūzūchē qù jīchǎng. | Tôi đi taxi đến sân bay.
银行 在 商店 的 右边 。 | Yínháng zài shāngdiàn de yòubian. | Ngân hàng ở bên phải cửa hàng.`},
{id:'cong-viec', nhom:'Cơ bản', ten:'Công việc', tu:`
工作 | gōngzuò | công việc, làm việc
公司 | gōngsī | công ty
上班 | shàngbān | đi làm
下班 | xiàbān | tan làm
经理 | jīnglǐ | giám đốc, quản lý
同事 | tóngshì | đồng nghiệp
忙 | máng | bận
累 | lèi | mệt
电脑 | diànnǎo | máy tính
开会 | kāihuì | họp
休息 | xiūxi | nghỉ ngơi`, cum:`
找 工作 | zhǎo gōngzuò | tìm việc
打 电话 | dǎ diànhuà | gọi điện thoại
发 邮件 | fā yóujiàn | gửi email
休息 一下 | xiūxi yíxià | nghỉ một lát`, cau:`
你 做 什么 工作 ？ | Nǐ zuò shénme gōngzuò? | Bạn làm nghề gì?
我 在 公司 上班 。 | Wǒ zài gōngsī shàngbān. | Tôi đi làm ở công ty.
今天 工作 很 忙 。 | Jīntiān gōngzuò hěn máng. | Hôm nay công việc rất bận.
你 几 点 下班 ？ | Nǐ jǐ diǎn xiàbān? | Mấy giờ bạn tan làm?`},
{id:'thoi-tiet', nhom:'Cơ bản', ten:'Thời tiết, sức khỏe', tu:`
天气 | tiānqì | thời tiết
热 | rè | nóng
冷 | lěng | lạnh
下雨 | xiàyǔ | mưa
太阳 | tàiyáng | mặt trời
身体 | shēntǐ | cơ thể, sức khỏe
头 | tóu | đầu
疼 | téng | đau
感冒 | gǎnmào | cảm cúm
药 | yào | thuốc
医院 | yīyuàn | bệnh viện`, cum:`
天气 很 好 | tiānqì hěn hǎo | thời tiết rất đẹp
头 疼 | tóu téng | đau đầu
吃 药 | chī yào | uống thuốc
多 喝 水 | duō hē shuǐ | uống nhiều nước`, cau:`
今天 天气 怎么样 ？ | Jīntiān tiānqì zěnmeyàng? | Thời tiết hôm nay thế nào?
外面 下雨 了 。 | Wàimiàn xiàyǔ le. | Bên ngoài mưa rồi.
你 哪儿 不 舒服 ？ | Nǐ nǎr bù shūfu? | Bạn khó chịu ở đâu?
我 感冒 了 ， 要 去 医院 。 | Wǒ gǎnmào le, yào qù yīyuàn. | Tôi bị cảm rồi, phải đi bệnh viện.`}
];
