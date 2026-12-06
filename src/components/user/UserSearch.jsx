import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import FormField from '@components/ui/FormField'

function UserSearch({searchQuery, setSearchQuery}) {
  return (
    <FormField
      placeholder='busca un usuario aqui...'
      icon={<SearchOutlinedIcon />}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  )
}

export default UserSearch