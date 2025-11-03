import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { searchProduct, addProductToCart } from "./tools.js";
import { AIMessage, ToolMessage } from "@langchain/core/messages";
import "./tools.js";
const tools = {
    searchProduct,
    addProductToCart
};
const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.0-flash",
    temperature: 0.5
});
const graph = new StateGraph(MessagesAnnotation)
    .addNode("tools", async (state, config) => {
    const lastMessage = state.messages[state.messages.length - 1];
    const toolCall = lastMessage?.tool_calls || [];
    const toolCallResult = await Promise.all(toolCall.map(async (call) => {
        const tool = tools[call.name];
        if (!tool) {
            throw new Error(`tool ${call.name} not found`);
        }
        const toolInput = call.args;
        const toolResult = await tool.func({ ...toolInput, token: config.metadata?.token });
        return new ToolMessage({ content: toolResult, tool_call_id: call.id || "" });
    }));
    state.messages.push(...toolCallResult);
    return state;
})
    .addNode("chat", async (state, config) => {
    const response = await model
        .bindTools([searchProduct, addProductToCart])
        .invoke(state.messages);
    state.messages.push(new AIMessage({ content: response.text, tool_calls: response.tool_calls }));
    return state;
})
    .addEdge("__start__", "chat")
    .addConditionalEdges("chat", async (state) => {
    const lastMessage = state.messages[state.messages.length - 1];
    if (lastMessage instanceof AIMessage && lastMessage.tool_calls?.length > 0) {
        return "tools";
    }
    else {
        return "__end__";
    }
})
    .addConditionalEdges("tools", async (state) => {
    const lastMessage = state.messages[state.messages.length - 1];
    if (lastMessage instanceof ToolMessage) {
        return "chat";
    }
    else {
        return "__end__";
    }
});
export const agent = graph.compile();
//# sourceMappingURL=agent.js.map