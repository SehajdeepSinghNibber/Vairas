import dotenv from 'dotenv'

dotenv.config()

export const config = {
    PORT : process.env.PORT || 8000,
    MONGO_URI : `${process.env.MONGO_URI}/vairas`,
    NODE_ENV : process.env.NODE_ENV,
    JWT_SECRET : process.env.JWT_SECRET
}