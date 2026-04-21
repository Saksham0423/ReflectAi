import { X } from 'lucide-react';
import { useState } from 'react';
import { Badge } from './Badge';
import { Button } from './Button';
import { Input } from './Input';

export function TagInput({ tags, setTags }) {
  const [value, setValue] = useState('');

  function addTag() {
    const trimmed = value.trim();
    if (!trimmed || tags.includes(trimmed)) return;
    setTags([...tags, trimmed]);
    setValue('');
  }

  function removeTag(tag) {
    setTags(tags.filter((item) => item !== tag));
  }

  return (
    <div className="space-y-3">
      <Input
        label="Tags"
        placeholder="Add a tag like study, relationships, career"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            addTag();
          }
        }}
      />
      <Button variant="outline" onClick={addTag}>
        Add tag
      </Button>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} className="gap-2">
            {tag}
            <button type="button" onClick={() => removeTag(tag)}>
              <X className="h-3.5 w-3.5" />
            </button>
          </Badge>
        ))}
      </div>
    </div>
  );
}
