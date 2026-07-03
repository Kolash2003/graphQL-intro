import { ApolloServer, gql } from 'apollo-server'

const TODOS = [
    {
        id: "1",
        task: "Todo 1",
        completed: true
    },
    {
        id: "2",
        task: "Todo 2",
        completed: true
    },
    {
        id: "3",
        task: "Todo 3",
        completed: true
    }
]

const typeDefs = gql`
    type Todo {
        id: ID!,
        task: String!,
        completed: Boolean
    }

    type Query {
        getAllTodos: [Todo]
        getTodo(id: ID!): Todo
    }
`;

const resolvers = {
    Query: {
        getAllTodos: () => {
            // how the client gets array of Todos in this query is defined here.

            return TODOS;
        },
        getTodo: (_, params) => {
            const todo = TODOS.find(todo => todo.id == params.id)
            return todo;
        }
    }
}


// create  a new apolloserver object using the constructor.
const server = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers
});

// by default appolo server get up and running on http://localhost:4000
server.listen().then(() => {
    console.log("graphql server is up")
})