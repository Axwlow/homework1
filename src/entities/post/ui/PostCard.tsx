interface PostCardProps {
    title: string;
    body: string;
}

export const PostCard = ({ title, body}: PostCardProps) => {
    return (
        <div style ={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '16px',
            backgroundColor: '#f9f9f9'
        }}>
            <h3 style={{ marginTop: 0, color: '#333' }}>{title}</h3>
            <p style={{ color: '#666', lineHeight: 1.5}}>{body}</p>
            </div>
    );
};