import express from 'express'
import userModel from '../Models/user.model.js';

const userRouter = express.Router()


userRouter.get('/', (req, res) => {
    res.send('home page');
})


userRouter.post('/userregister', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existinguser = await userModel.findOne({ email })
        if (existinguser) {
            res
                .json({ 'message': "Email Already Registered" })
                .status(202)
        } else {

            const user = userModel({ name, email, password });
            await user.save()
            res
                .json({
                    "message": "User Registered Sucessfully"
                })
                .status(201)
        }




    } catch (error) {
        res
            .json({
                "message": error,
            })
            .status(401)


    }



})


userRouter.patch('/userupdate/:id', async (req, res) => {

    try {

        const { id } = req.params;

        const { name, email, password } = req.body;

        const user = await userModel.findByIdAndUpdate(id, {
            name,
            email,
            password
        },
            {
                new: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        return res.status(200).json({
            message: "User Updated Successfully",
            user
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

});



export default userRouter;