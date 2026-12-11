import { Box, Text } from "@chakra-ui/react"
import { Link as RouterLink, Navigate } from "react-router-dom"
import { useContext } from "react"
import { AppContext } from "../components/AppContext"

const ContaInfo = () => { 
    const { user } = useContext(AppContext)

    if (!user) {
        return <Navigate to='/' replace />
    }

    return (
        <Box backgroundColor='white' borderRadius='25px' margin='25px' padding='25px'>
            <Text fontSize='3xl' fontWeight='bold'>
                Informações da conta
            </Text>
            <Text fontSize='xl'>Nome: {user.name}</Text>
            <Text fontSize='xl'>Email: {user.email}</Text>
            <RouterLink to={`/conta/${user.id}`}>
                <Text fontSize='xl' textDecoration='underline'>
                    Acessar conta
                </Text>
            </RouterLink>
        </Box>
    )
}

export default ContaInfo
