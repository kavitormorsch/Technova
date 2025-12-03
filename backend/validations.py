def validate_required_fields(params, required_fields):
    missing_fields = []
    
    for field in required_fields:
        if field not in params:
            missing_fields.append(field)
    
    return missing_fields

def validate_possible_fields(params, possible_fields):
    return [field for field in params if field not in possible_fields]