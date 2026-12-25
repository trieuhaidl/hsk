// Mỗi dòng: chữ Trung | pinyin | nghĩa. Trong cụm từ và câu, dấu cách ngăn các từ (dùng cho bài ghép câu).
const BAI_CO_SAN = [
{id:'bai-1-tinh-yeu', ten:'Bài 1: Tình yêu đơn giản', tu:`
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
{id:'bai-2-ban-chan-chinh', ten:'Bài 2: Người bạn chân chính', tu:`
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
{id:'bai-3-an-tuong', ten:'Bài 3: Ấn tượng của giám đốc đối với tôi rất tốt', tu:`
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
{id:'bai-4-kiem-tien', ten:'Bài 4: Đừng quá nôn nóng kiếm tiền', tu:`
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
{id:'bai-5-mua-sam', ten:'Bài 5: Mua sắm, giảm giá', tu:`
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
{id:'chao-hoi', ten:'Chào hỏi', tu:`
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
{id:'gioi-thieu', ten:'Giới thiệu bản thân', tu:`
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
{id:'so-dem', ten:'Số đếm', tu:`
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
{id:'gia-dinh', ten:'Gia đình', tu:`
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
{id:'thoi-gian', ten:'Thời gian', tu:`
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
{id:'an-uong', ten:'Ăn uống', tu:`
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
{id:'mua-sam', ten:'Mua sắm', tu:`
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
{id:'di-lai', ten:'Đi lại, hỏi đường', tu:`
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
{id:'cong-viec', ten:'Công việc', tu:`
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
{id:'thoi-tiet', ten:'Thời tiết, sức khỏe', tu:`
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
