
function getId() {
    let id = Date.now()
    return function () {
        return id++
    }
}
let id = getId()


function getInnerId() {
    let id = 1;
    return function () {
        return id++
    }
}
let innerId = getInnerId()



const cartList = [
    {
        ischecked: true,
        id: id(), store: '艾畅旗舰店',
        productList: [
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-11.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-12.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
        ]
    },
    {
        ischecked: true,
        id: id(), store: '伊利纯生旗舰店',
        productList: [
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-11.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-12.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-13.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-14.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-15.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
            {
                id: innerId(),
                ischecked: true,
                src: '../img/pd/sf-16.jpg',
                title: '【黑卡96折】Apple 苹果 Iphone7(A1660)移动联通电信4G手机 国内行货',
                color: '标配版',
                version: '5.7英寸',
                weight: 3.3,
                price: 100,
                sum: 1
            },
        ]
    },
];

module.exports = { cartList }