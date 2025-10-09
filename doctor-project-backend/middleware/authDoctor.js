import jwt from 'jsonwebtoken'

//fsd

const authDoctor = async(req, res, next) => {
	try {
		const {dtoken} = req.headers;
		if(!dtoken){
			res.json({success:false,message:'Not autherized'})
		}
		const tokenDecode = jwt.verify(dtoken, process.env.JWT_SECRET)

		req.body.docId = tokenDecode.id

		next()
	} catch (error) {
		console.log(error);
		res.json({success:false,message:error.message})
	}
}

export default authDoctor;