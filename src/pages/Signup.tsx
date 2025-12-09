import styled from "styled-components";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";

export const Wrapper = styled.div`
    width: 100vw;
    height: 100dvh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f5f5f5;
`;

export const Card = styled.div`
    width: 100%;
    max-width: 350px;
    padding: 40px 32px;
    box-sizing: border-box;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
`;

export const Title = styled.h1`
    font-size: 26px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 24px;
    margin-top: 0;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
`

const Input = styled.input`
    padding: 14px;
    box-sizing: border-box;
    border-radius: 10px;
    border: 1px solid #ddd;
    font-size: 16px;
    
    &:focus {
        outline: none;
        border-color: #6c5ce7;
    }
`

const ErrorText = styled.span`
    color: #d63031;
    font-size: 12px;
    margin-top: 4px;
`

const Button = styled.button`
    padding: 14px;
    background-color: #6c5ce7;
    color: #fff;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    
    &:hover {
        background: #574bd6;
    }
`

function Signup() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        const data = {username, password, name, email};
        e.preventDefault();
        const queryString = new URLSearchParams(data).toString();
        navigate(`/result?${queryString}`);
    }


    return (
        <Wrapper>
            <Card>
                <Title>회원가입</Title>
                <Form onSubmit={onSubmit}>
                    <InputGroup>
                        <Input placeholder={"아이디"} onChange={(e) => setUsername(e.target.value)} />
                        <ErrorText>에러메시지</ErrorText>
                    </InputGroup>
                    <InputGroup>
                        <Input placeholder={"비밀번호"} type={"password"}  onChange={(e) => setPassword(e.target.value)} />
                        <ErrorText>에러메시지</ErrorText>
                    </InputGroup>
                    <InputGroup>
                        <Input placeholder={"이름"} onChange={(e) => setName(e.target.value)} />
                        <ErrorText>에러메시지</ErrorText>
                    </InputGroup>
                    <InputGroup>
                        <Input placeholder={"이메일"} type={"email"} onChange={(e) => setEmail(e.target.value)} />
                        <ErrorText>에러메시지</ErrorText>
                    </InputGroup>

                    <Button>회원가입</Button>
                </Form>
            </Card>
        </Wrapper>
    );
}

export default Signup;
