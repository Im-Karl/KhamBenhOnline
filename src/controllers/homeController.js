import e from 'express';
import db from '../models/index'

let getHomePage = async (req, res) => {
    try {
        let data = await db.User.findAll();
        return res.render('homepage.ejs', {
            data: JSON.stringify(data)
        });
        // Phần này là do đã set những ejs sẽ tự truy cập vào view engine từ bên file viewEngine 
    } catch (error) {
        console.error(error)
    }
}

let getAboutPage = (req,res) => {
    return res.render('test/about.ejs');
}



module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage
}